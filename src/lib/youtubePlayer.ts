declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number }) => void;
          };
        },
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  loadVideoById: (args: { videoId: string; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  getPlayerState: () => number;
  getIframe?: () => HTMLIFrameElement;
  destroy: () => void;
}

export type YouTubePlaybackStatus = 'loading' | 'playing' | 'paused' | 'blocked' | 'error';

class YouTubeAudioController {
  private player: YTPlayerInstance | null = null;
  private isReady = false;
  private apiLoadingPromise: Promise<void> | null = null;
  private pendingVideo: { videoId: string; startSeconds: number } | null = null;
  private activeVideoId: string | null = null;
  private onStateCallback: ((status: YouTubePlaybackStatus) => void) | null = null;
  private blockedTimer: number | null = null;

  private clearBlockedTimer() {
    if (this.blockedTimer !== null) {
      window.clearTimeout(this.blockedTimer);
      this.blockedTimer = null;
    }
  }

  private hasConnectedIframe(): boolean {
    if (!this.player) return false;
    try {
      const iframe = this.player.getIframe?.();
      return Boolean(iframe && iframe.isConnected);
    } catch {
      return false;
    }
  }

  public init(containerId: string): Promise<void> {
    if (typeof window === 'undefined') return Promise.resolve();

    // If the previous player belonged to an unmounted DOM node, rebuild cleanly
    if (this.player && !this.hasConnectedIframe()) {
      this.destroy();
    }

    if (this.player && this.isReady) return Promise.resolve();

    if (!this.apiLoadingPromise) {
      this.apiLoadingPromise = new Promise<void>((resolve) => {
        const createPlayer = () => {
          if (!window.YT?.Player) {
            this.apiLoadingPromise = null;
            resolve();
            return;
          }
          const el = document.getElementById(containerId);
          if (!el) {
            this.apiLoadingPromise = null;
            resolve();
            return;
          }

          this.player = new window.YT.Player(containerId, {
            width: '200',
            height: '200',
            playerVars: {
              autoplay: 0,
              controls: 0,
              disablekb: 1,
              enablejsapi: 1,
              fs: 0,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin,
            },
            events: {
              onReady: () => {
                this.isReady = true;
                this.player?.setVolume(70);
                if (this.pendingVideo && this.activeVideoId === this.pendingVideo.videoId) {
                  this.player?.unMute();
                  this.player?.loadVideoById(this.pendingVideo);
                  this.player?.playVideo();
                }
                resolve();
              },
              onStateChange: (event) => {
                const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
                const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
                const bufferingState = window.YT?.PlayerState?.BUFFERING ?? 3;
                const endedState = window.YT?.PlayerState?.ENDED ?? 0;

                if (event.data === playingState) {
                  this.clearBlockedTimer();
                  this.onStateCallback?.('playing');
                } else if (event.data === bufferingState) {
                  this.onStateCallback?.('loading');
                } else if (event.data === pausedState || event.data === endedState) {
                  this.clearBlockedTimer();
                  this.onStateCallback?.('paused');
                }
              },
              onError: () => {
                this.clearBlockedTimer();
                this.onStateCallback?.('error');
              },
            },
          });
        };

        if (window.YT?.Player) {
          createPlayer();
          return;
        }

        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          prevReady?.();
          createPlayer();
        };

        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
          const script = document.createElement('script');
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          document.head.appendChild(script);
        }
      });
    }

    return this.apiLoadingPromise;
  }

  public play(
    videoId: string,
    startSeconds: number,
    onState?: (status: YouTubePlaybackStatus) => void,
    forceReload = false,
  ) {
    const isSameVideo = this.activeVideoId === videoId;
    this.activeVideoId = videoId;
    this.onStateCallback = onState ?? null;
    this.pendingVideo = { videoId, startSeconds };
    this.clearBlockedTimer();

    // Notify loading state right away
    this.onStateCallback?.('loading');

    // If browser autoplay policy blocks hover playback, report 'blocked' so UI invites a click
    this.blockedTimer = window.setTimeout(() => {
      if (this.activeVideoId !== videoId) return;
      try {
        const state = this.player?.getPlayerState?.();
        if (state !== 1 && state !== 3) {
          this.onStateCallback?.('blocked');
        }
      } catch {
        this.onStateCallback?.('blocked');
      }
    }, 3500);

    if (this.player && this.isReady && this.hasConnectedIframe()) {
      try {
        this.player.unMute();
        this.player.setVolume(70);
        if (!isSameVideo || forceReload) {
          this.player.loadVideoById({ videoId, startSeconds });
        }
        this.player.playVideo();
      } catch {
        this.clearBlockedTimer();
        this.onStateCallback?.('error');
      }
    }
  }

  public pause() {
    this.activeVideoId = null;
    this.pendingVideo = null;
    this.clearBlockedTimer();
    if (this.player && this.isReady && this.hasConnectedIframe()) {
      try {
        this.player.pauseVideo();
      } catch {
        // Ignore pause error before ready
      }
    }
  }

  public destroy() {
    this.pause();
    if (this.player) {
      try {
        this.player.destroy();
      } catch {
        // Ignore destroy errors
      }
      this.player = null;
      this.isReady = false;
      this.apiLoadingPromise = null;
    }
  }
}

export const youtubeAudioController = new YouTubeAudioController();
