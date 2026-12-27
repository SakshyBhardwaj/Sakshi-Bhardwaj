import { CSSProperties } from 'react';

export type WallpaperId =
  | 'aurora'
  | 'white'
  | 'grey'
  | 'black'
  | 'hills'
  | 'golden-hour'
  | 'meadow'
  | 'cliff-path'
  | 'open-sea'
  | 'main-street'
  | 'river-valley'
  | 'coastal-cove'
  | 'canvas'
  | 'swatches'
  | 'specimen'
  | 'bauhaus'
  | 'blueprint'
  | 'custom';

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  subtitle?: string;
  category: 'Classic' | 'Hills' | 'Paintings' | 'Design Stories';
  isDark?: boolean;
  isPhoto?: boolean;
  style: CSSProperties;
  thumbStyle?: CSSProperties;
}

// Default wallpaper matching the exact warm-peach → cream → sky → periwinkle-lavender gradient in the user's screenshot
export const AURORA_WALLPAPER_STYLE: CSSProperties = {
  backgroundColor: '#F6EEE6',
  backgroundImage: [
    'radial-gradient(ellipse 68% 64% at 4% 8%, rgba(255, 224, 148, 0.86) 0%, rgba(255, 224, 148, 0) 68%)',
    'radial-gradient(ellipse 62% 68% at 10% 94%, rgba(255, 166, 138, 0.82) 0%, rgba(255, 166, 138, 0) 66%)',
    'radial-gradient(ellipse 62% 64% at 92% 10%, rgba(164, 212, 255, 0.85) 0%, rgba(164, 212, 255, 0) 66%)',
    'radial-gradient(ellipse 68% 72% at 88% 92%, rgba(167, 139, 255, 0.88) 0%, rgba(167, 139, 255, 0) 68%)',
    'radial-gradient(ellipse 52% 48% at 50% 44%, rgba(255, 252, 244, 0.92) 0%, rgba(255, 252, 244, 0) 72%)',
    'linear-gradient(125deg, #FFF1CF 0%, #FAF6EF 48%, #E6EBFF 100%)',
  ].join(', '),
};

export const WALLPAPERS: WallpaperOption[] = [
  // Classic
  {
    id: 'aurora',
    name: 'Aurora',
    category: 'Classic',
    style: AURORA_WALLPAPER_STYLE,
  },
  {
    id: 'white',
    name: 'White',
    category: 'Classic',
    style: { backgroundColor: '#FFFFFF', backgroundImage: 'none' },
  },
  {
    id: 'grey',
    name: 'Grey',
    category: 'Classic',
    style: { backgroundColor: '#E5E7EB', backgroundImage: 'none' },
  },
  {
    id: 'black',
    name: 'Black',
    category: 'Classic',
    isDark: true,
    style: { backgroundColor: '#0A0B0D', backgroundImage: 'none' },
  },

  // Hills
  {
    id: 'hills',
    name: 'Painted hills',
    category: 'Hills',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/hills.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/hills-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'golden-hour',
    name: 'Golden hour',
    category: 'Hills',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/golden-hour.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/golden-hour-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'meadow',
    name: 'Meadow',
    category: 'Hills',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/meadow.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/meadow-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },

  // Paintings
  {
    id: 'cliff-path',
    name: 'Cliff path',
    category: 'Paintings',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/cliff-path.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/cliff-path-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'open-sea',
    name: 'Open sea',
    category: 'Paintings',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/open-sea.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/open-sea-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'main-street',
    name: 'Main street',
    category: 'Paintings',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/main-street.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/main-street-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'river-valley',
    name: 'River valley',
    category: 'Paintings',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/river-valley.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/river-valley-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
  {
    id: 'coastal-cove',
    name: 'Coastal cove',
    category: 'Paintings',
    isPhoto: true,
    style: {
      backgroundImage: 'url("/assets/wallpapers/coastal-cove.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    thumbStyle: {
      backgroundImage: 'url("/assets/wallpapers/coastal-cove-thumb.webp")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },

  // Design Stories
  {
    id: 'canvas',
    name: 'Canvas',
    subtitle: 'Where every project starts',
    category: 'Design Stories',
    style: {
      backgroundColor: '#FAF8F4',
      backgroundImage: 'radial-gradient(circle, rgba(168, 146, 114, 0.24) 1.5px, transparent 1.5px)',
      backgroundSize: '20px 20px',
    },
  },
  {
    id: 'swatches',
    name: 'Swatches',
    subtitle: 'A palette in progress',
    category: 'Design Stories',
    style: {
      backgroundColor: '#F6F4EF',
      backgroundImage: [
        'radial-gradient(circle at 22% 72%, rgba(47, 91, 255, 0.36) 0%, transparent 34%)',
        'radial-gradient(circle at 52% 28%, rgba(242, 155, 192, 0.42) 0%, transparent 34%)',
        'radial-gradient(circle at 80% 66%, rgba(246, 200, 95, 0.38) 0%, transparent 34%)',
        'radial-gradient(circle at 15% 22%, rgba(27, 146, 97, 0.26) 0%, transparent 32%)',
      ].join(', '),
    },
  },
  {
    id: 'specimen',
    name: 'Specimen',
    subtitle: 'Type is half the interface',
    category: 'Design Stories',
    style: {
      backgroundColor: '#FAF8F3',
      backgroundImage: 'repeating-linear-gradient(0deg, rgba(26,26,24,0.04) 0 1px, transparent 1px 28px)',
    },
  },
  {
    id: 'bauhaus',
    name: 'Bauhaus',
    subtitle: 'Form follows function',
    category: 'Design Stories',
    style: {
      backgroundColor: '#F3EFE6',
      backgroundImage: [
        'radial-gradient(circle at 14% 78%, rgba(229, 77, 66, 0.72) 0 9%, transparent 9.4%)',
        'radial-gradient(circle at 84% 24%, rgba(246, 198, 68, 0.78) 0 11%, transparent 11.4%)',
        'linear-gradient(125deg, transparent 58%, rgba(47, 91, 255, 0.16) 58%, rgba(47, 91, 255, 0.16) 76%, transparent 76%)',
      ].join(', '),
    },
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    subtitle: 'Every screen starts as a wireframe',
    category: 'Design Stories',
    isDark: true,
    style: {
      backgroundColor: '#1E3A8A',
      backgroundImage: [
        'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
        'linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
        'linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
        'linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)',
      ].join(', '),
      backgroundSize: '20px 20px, 20px 20px, 100px 100px, 100px 100px',
    },
  },
];

export const ACCENT_COLORS = [
  { id: 'blue', label: 'Cobalt Blue', hex: '#2F5BFF' },
  { id: 'purple', label: 'Studio Violet', hex: '#8B5CF6' },
  { id: 'green', label: 'Emerald', hex: '#169454' },
  { id: 'amber', label: 'Amber', hex: '#D99A26' },
  { id: 'orange', label: 'Coral Orange', hex: '#F97316' },
  { id: 'red', label: 'Crimson', hex: '#E14444' },
  { id: 'ink', label: 'Charcoal', hex: '#1A1A18' },
];

export const CURSOR_COLORS = [
  { id: 'green', hex: '#16A34A' },
  { id: 'blue', hex: '#2563EB' },
  { id: 'purple', hex: '#7B61FF' },
  { id: 'pink', hex: '#EC4899' },
  { id: 'orange', hex: '#F97316' },
  { id: 'gold', hex: '#EAB308' },
];

export function getWallpaperStyle(
  id: WallpaperId,
  customDataUrl: string | null,
): { style: CSSProperties; isDark: boolean; isPhoto: boolean } {
  if (id === 'custom' && customDataUrl) {
    return {
      isDark: false,
      isPhoto: true,
      style: {
        backgroundImage: `url("${customDataUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      },
    };
  }
  const found = WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
  return {
    style: found.style,
    isDark: Boolean(found.isDark),
    isPhoto: Boolean(found.isPhoto),
  };
}
