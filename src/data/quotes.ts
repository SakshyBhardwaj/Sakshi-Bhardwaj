export interface QuoteScript {
  id: string;
  label: string;
  line1: string;
  line2: string;
  line3: string;
  signoff: string;
  channelHandle: string;
  shortTitle: string;
}

export const STITCH_HOTLINK_MEADOW_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD31r9Rf2sui5YSQbi1sEMdG4haNm9ickJMCaZtxGI3eCsYGIUm-7pyJr7s2GWFYV8HxuvIK4L_KhQnjbdG3qUEYB1ShMyZfWV8hHe12T9HBtbWydSbWVUMfvQervovqQ6BjuaQUfsGhINfdi1Ze2_KCninrgspI3w0sZXsvYF8hmsuA2cw2oRcoMjALodCsAY6o3FtltgjHtRwF84UGChkwNKYjAaRr7L1uIUQotc_1sw6BFMi1UWx2KA9q9I';

export const LOCAL_FALLBACK_MEADOW_URL =
  '/src/assets/images/meadow_sunbeams_fallback_1797525456476.jpg';

export const SHORT_DURATION = 15.0;

export const QUOTE_TIMELINE = {
  line1Start: 0.8,
  line2Start: 4.2,
  line3Start: 7.8,
  signoffStart: 10.8,
  fadeOutStart: 14.6,
} as const;

export const QUOTE_PRESETS: QuoteScript[] = [
  {
    id: 'quiet-mornings',
    label: 'Quiet Mornings',
    line1: 'Sometimes the quietest mornings',
    line2: 'carry the softest reminders',
    line3: 'that you are still growing.',
    signoff: '— take a slow breath',
    channelHandle: '@sunbeam.meadow',
    shortTitle: 'Sunbeam Meadow — Quiet Mornings #shorts #mindfulness',
  },
  {
    id: 'golden-hour',
    label: 'Golden Hour',
    line1: 'Not every season asks you',
    line2: 'to rush toward the bloom,',
    line3: 'some ask you simply to rest.',
    signoff: '— stay a little while',
    channelHandle: '@sunbeam.meadow',
    shortTitle: 'Sunbeam Meadow — Golden Hour #shorts #calm',
  },
  {
    id: 'gentle-pace',
    label: 'Gentle Pace',
    line1: 'Even the tallest wildflowers',
    line2: 'began unseen beneath the soil',
    line3: 'waiting for warm morning light.',
    signoff: '— trust your timing',
    channelHandle: '@sunbeam.meadow',
    shortTitle: 'Sunbeam Meadow — Gentle Pace #shorts #lifequotes',
  },
  {
    id: 'after-rain',
    label: 'After Rain',
    line1: 'Let the heavy clouds pass by',
    line2: 'without forgetting how deeply',
    line3: 'they watered what comes next.',
    signoff: '— brighter days unfold',
    channelHandle: '@sunbeam.meadow',
    shortTitle: 'Sunbeam Meadow — After Rain #shorts #reflection',
  },
];

export const DEFAULT_QUOTE_SCRIPT = QUOTE_PRESETS[0];
