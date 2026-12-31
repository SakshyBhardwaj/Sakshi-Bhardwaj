import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import express from 'express';
import cookieParser from 'cookie-parser';
import {
  SESSION_COOKIE_NAME,
  STATE_COOKIE_NAME,
  consumeOAuthState,
  createOAuthState,
  deleteSessionToken,
  getRedirectUri,
  getSessionToken,
  isAllowedRequestOrigin,
  renderOAuthCallbackHtml,
  saveSessionToken,
} from './server/oauthHelpers.ts';

const SPOTIFY_AUTHORIZE_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_SCOPE =
  'user-read-private user-top-read user-read-recently-played user-read-playback-state user-modify-playback-state';

const ROTATION_QUERIES = [
  { id: 'vansire', title: 'Nice to See You', artist: 'Vansire' },
  { id: 'krishna', title: 'Karo Hanuman Chalisa', artist: 'Krishna Das' },
  { id: 'mountains', title: 'I Love the Mountains', artist: 'Super Simple Songs' },
  { id: 'yellow', title: 'Yellow', artist: 'Coldplay' },
];

interface CachedAppToken {
  token: string;
  expiresAt: number;
}

let cachedClientToken: CachedAppToken | null = null;

function isSafeHttpsUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

async function getSpotifyAppAccessToken(): Promise<string | null> {
  const clientId = process.env['SPOTIFY_CLIENT_ID'];
  const clientSecret = process.env['SPOTIFY_CLIENT_SECRET'];
  if (!clientId || !clientSecret) return null;

  if (cachedClientToken && cachedClientToken.expiresAt > Date.now() + 30_000) {
    return cachedClientToken.token;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const resp = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });

  if (!resp.ok) return null;
  const data = (await resp.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) return null;

  cachedClientToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return cachedClientToken.token;
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use(cookieParser());

const BASE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  path: '/',
};

const STATE_COOKIE_BASE = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  path: '/auth/callback',
};

// 1. Spotify OAuth Authorization URL
app.get('/api/auth/url', (_req, res) => {
  const clientId = process.env['SPOTIFY_CLIENT_ID'];
  if (!clientId) {
    res.status(500).json({
      error: 'SPOTIFY_CLIENT_ID is not configured in Settings > Secrets.',
    });
    return;
  }

  const { state, nonce } = createOAuthState();
  res.cookie(STATE_COOKIE_NAME, nonce, {
    ...STATE_COOKIE_BASE,
    maxAge: 10 * 60 * 1000,
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: getRedirectUri('/auth/callback'),
    response_type: 'code',
    scope: SPOTIFY_SCOPE,
    state,
    show_dialog: 'false',
  });

  res.json({ url: `${SPOTIFY_AUTHORIZE_URL}?${params.toString()}` });
});

// 2. Spotify OAuth Callback (both with and without trailing slash)
app.get(['/auth/callback', '/auth/callback/'], async (req, res) => {
  const error = typeof req.query['error'] === 'string' ? req.query['error'] : undefined;
  const code = typeof req.query['code'] === 'string' ? req.query['code'] : undefined;
  const state = typeof req.query['state'] === 'string' ? req.query['state'] : undefined;
  const stateNonce = req.cookies?.[STATE_COOKIE_NAME] as string | undefined;

  res.clearCookie(STATE_COOKIE_NAME, STATE_COOKIE_BASE);

  if (error || !code || !consumeOAuthState(state, stateNonce)) {
    res
      .status(400)
      .type('html')
      .send(renderOAuthCallbackHtml(false, error || 'Invalid OAuth state'));
    return;
  }

  try {
    const clientId = process.env['SPOTIFY_CLIENT_ID'] || '';
    const clientSecret = process.env['SPOTIFY_CLIENT_SECRET'] || '';
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    const tokenResp = await fetch(SPOTIFY_TOKEN_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: getRedirectUri('/auth/callback'),
      }),
    });

    const tokenData = (await tokenResp.json()) as {
      access_token?: string;
      refresh_token?: string;
      error?: string;
    };

    if (!tokenResp.ok || !tokenData.access_token) {
      throw new Error(tokenData.error || 'Token exchange failed');
    }

    const sessionId = crypto.randomBytes(32).toString('hex');
    saveSessionToken(sessionId, tokenData.access_token, tokenData.refresh_token);
    res.cookie(SESSION_COOKIE_NAME, sessionId, {
      ...BASE_COOKIE_OPTIONS,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.type('html').send(renderOAuthCallbackHtml(true));
  } catch (err) {
    console.error('Spotify OAuth callback error:', err);
    res
      .status(500)
      .type('html')
      .send(renderOAuthCallbackHtml(false, 'Token exchange failed'));
  }
});

// 3. Auth status
app.get('/api/auth/status', (req, res) => {
  const sid = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  const configured = Boolean(
    process.env['SPOTIFY_CLIENT_ID'] && process.env['SPOTIFY_CLIENT_SECRET'],
  );
  res.json({
    connected: Boolean(getSessionToken(sid)),
    configured,
  });
});

// 4. Logout (CSRF origin protected)
app.post('/api/auth/logout', (req, res) => {
  if (!isAllowedRequestOrigin(req.headers.origin)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }
  const sid = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  deleteSessionToken(sid);
  res.clearCookie(SESSION_COOKIE_NAME, BASE_COOKIE_OPTIONS);
  res.json({ ok: true });
});

// 5. Spotify Rotation Track Metadata & Audio Previews
app.get('/api/spotify/rotation', async (req, res) => {
  const sid = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  const userToken = getSessionToken(sid);
  const configured = Boolean(
    process.env['SPOTIFY_CLIENT_ID'] && process.env['SPOTIFY_CLIENT_SECRET'],
  );

  const token = userToken || (await getSpotifyAppAccessToken());
  if (!token) {
    res.json({
      connected: Boolean(userToken),
      configured,
      source: 'local',
      tracks: [],
    });
    return;
  }

  try {
    // If user requested their live Spotify top tracks and is authenticated
    if (req.query['source'] === 'me' && userToken) {
      const topResp = await fetch(
        'https://api.spotify.com/v1/me/top/tracks?limit=4&time_range=short_term',
        { headers: { Authorization: `Bearer ${userToken}` } },
      );
      if (topResp.ok) {
        const topData = (await topResp.json()) as {
          items?: Array<{
            id: string;
            name: string;
            uri: string;
            preview_url: string | null;
            external_urls?: { spotify?: string };
            artists?: Array<{ name: string }>;
            album?: { images?: Array<{ url: string }> };
          }>;
        };
        if (topData.items && topData.items.length > 0) {
          res.json({
            connected: true,
            configured,
            source: 'spotify-me',
            tracks: topData.items.map((t) => ({
              id: t.id,
              title: t.name,
              artist: t.artists?.map((a) => a.name).join(', ') || 'Spotify Artist',
              uri: t.uri,
              previewUrl: isSafeHttpsUrl(t.preview_url),
              albumArt: isSafeHttpsUrl(t.album?.images?.[0]?.url),
              spotifyUrl: isSafeHttpsUrl(t.external_urls?.spotify),
            })),
          });
          return;
        }
      }
    }

    // Otherwise enrich the 4 curated On Rotation tracks via Spotify Search API
    const enriched = await Promise.all(
      ROTATION_QUERIES.map(async (q) => {
        const searchParams = new URLSearchParams({
          q: `track:${q.title} artist:${q.artist}`,
          type: 'track',
          limit: '1',
        });
        const resp = await fetch(
          `https://api.spotify.com/v1/search?${searchParams.toString()}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (!resp.ok) {
          return { id: q.id, title: q.title, artist: q.artist };
        }
        const data = (await resp.json()) as {
          tracks?: {
            items?: Array<{
              uri: string;
              preview_url: string | null;
              external_urls?: { spotify?: string };
              album?: { images?: Array<{ url: string }> };
            }>;
          };
        };
        const match = data.tracks?.items?.[0];
        return {
          id: q.id,
          title: q.title,
          artist: q.artist,
          uri: match?.uri ?? null,
          previewUrl: isSafeHttpsUrl(match?.preview_url),
          albumArt: isSafeHttpsUrl(match?.album?.images?.[0]?.url),
          spotifyUrl: isSafeHttpsUrl(match?.external_urls?.spotify),
        };
      }),
    );

    res.json({
      connected: Boolean(userToken),
      configured,
      source: 'spotify-search',
      tracks: enriched,
    });
  } catch (err) {
    console.error('Spotify API lookup error:', err);
    res.json({
      connected: Boolean(userToken),
      configured,
      source: 'local',
      tracks: [],
    });
  }
});

// 6. Trigger active Spotify Connect playback when authenticated
app.post('/api/spotify/play', async (req, res) => {
  if (!isAllowedRequestOrigin(req.headers.origin)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }

  const sid = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
  const userToken = getSessionToken(sid);
  if (!userToken) {
    res.status(401).json({ error: 'Spotify account not connected' });
    return;
  }

  const uri = typeof req.body?.uri === 'string' ? req.body.uri : '';
  if (!/^spotify:track:[A-Za-z0-9]+$/.test(uri)) {
    res.status(400).json({ error: 'Invalid Spotify track URI' });
    return;
  }

  try {
    const playResp = await fetch('https://api.spotify.com/v1/me/player/play', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${userToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ uris: [uri] }),
    });

    if (playResp.status === 204 || playResp.ok) {
      res.json({ ok: true });
      return;
    }

    res.status(200).json({
      ok: false,
      reason: playResp.status === 404 ? 'no_active_device' : 'playback_unavailable',
    });
  } catch {
    res.status(200).json({ ok: false, reason: 'network_error' });
  }
});

async function startServer() {
  const port = Number(process.env['PORT'] || 3000);
  if (process.env['NODE_ENV'] !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve('dist');
    app.use(express.static(distPath));
    app.get(/.*/, (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
