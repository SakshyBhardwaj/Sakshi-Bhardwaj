import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  Lightbulb,
  Linkedin,
  OctagonAlert,
  Pencil,
  Plane,
  Puzzle,
  Shuffle,
  Stamp,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavSectionId } from '../data/portfolioData';
import { youtubeAudioController, YouTubePlaybackStatus } from '../lib/youtubePlayer';
import { AnimatedLogo } from './AnimatedLogo';
import { useOs } from './os/OsContext';

interface AboutViewProps {
  onNavigate: (section: NavSectionId) => void;
}

const WORKING_WITH_ME = [
  {
    id: 'why',
    title: 'I’ll Question the “Why”',
    icon: Lightbulb,
    iconColor: '#E5A93B',
    quote:
      "If a feature doesn't solve a real problem, I'll say so. We're not here to ship pixels — we're here to ship outcomes.",
  },
  {
    id: 'messy',
    title: 'I Like the Messy Middle',
    icon: Puzzle,
    iconColor: '#4BA87D',
    quote:
      'The best discovery happens when you’re knee-deep in ambiguity, constraints, and questions where nothing makes sense yet.',
  },
  {
    id: 'beyond',
    title: 'I’ll Think Beyond the Screen',
    icon: Compass,
    iconColor: '#4E67FF',
    quote:
      "Good UI doesn't stop at the pixels. I think about people, processes, business goals, and what happens on the handoff.",
  },
  {
    id: 'honest',
    title: 'I’m Not Afraid to Say “This Isn’t Working.”',
    icon: OctagonAlert,
    iconColor: '#DF5B4E',
    quote:
      'My team knows they can count on me for honest, constructive feedback—from clunky flows, misaligned specs, and things no one actually wants to say.',
  },
  {
    id: 'tangible',
    title: 'Make Ideas Tangible',
    icon: Pencil,
    iconColor: '#C47E3A',
    quote:
      'Quick prototypes, live interactions, and rough sketches beat endless slide decks every single time.',
  },
];

interface RotationTrack {
  id: string;
  title: string;
  artist: string;
  videoId: string;
  youtubeUrl: string;
  startSeconds: number;
  bg: string;
  accent: string;
}

const ROTATION_TRACKS: RotationTrack[] = [
  {
    id: 'vansire',
    title: 'Nice to See You',
    artist: 'Vansire',
    videoId: '2IrIPXSpQWM',
    youtubeUrl: 'https://www.youtube.com/watch?v=2IrIPXSpQWM',
    startSeconds: 0,
    bg: 'radial-gradient(circle at 45% 40%, #F29A52 0%, #B75534 55%, #3B1E17 100%)',
    accent: '#F8D49A',
  },
  {
    id: 'krishna',
    title: 'Hanuman Chalisa',
    artist: 'Krishna Das',
    videoId: 'qkHH_Iksjjo',
    youtubeUrl: 'https://www.youtube.com/watch?v=qkHH_Iksjjo',
    startSeconds: 0,
    bg: 'radial-gradient(circle at 50% 42%, #F3E5CF 0%, #B58D67 52%, #473222 100%)',
    accent: '#FAF4EA',
  },
  {
    id: 'mountains',
    title: 'I Love the Mountains',
    artist: 'Super Simple Songs',
    videoId: 'mmjbF3A30eQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=mmjbF3A30eQ',
    startSeconds: 0,
    bg: 'radial-gradient(circle at 50% 50%, #F7F7F5 0%, #D9E6DB 55%, #698F73 100%)',
    accent: '#2D593D',
  },
  {
    id: 'yellow',
    title: 'Yellow',
    artist: 'Coldplay',
    videoId: 'yKNxeF4KMsY',
    youtubeUrl: 'https://www.youtube.com/watch?v=yKNxeF4KMsY',
    startSeconds: 0,
    bg: 'radial-gradient(circle at 48% 46%, #F3C44E 0%, #6A5831 46%, #181818 100%)',
    accent: '#FFE799',
  },
];

const RANDOM_FACTS = [
  { num: '#01/37', text: 'My favorite book is Palace of Illusions' },
  { num: '#22/37', text: 'I have a ritual of Sunday deep cleans' },
  { num: '#33/37', text: "I'm trying to read 24 books this year" },
  { num: '#08/37', text: 'I keep boarding passes from every trip I take' },
  { num: '#14/37', text: 'Every big UX breakthrough starts on grid paper' },
];

const LIFESTYLE_PHOTOS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.33__3__f6eb0484.jpeg',
    alt: 'Crescent moon above pink twilight clouds over the ocean shore',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.34__6__53ac3ddb.jpeg',
    alt: 'View of airplane wing above soft white clouds in clear blue sky',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.33__2__40ecacdc.jpeg',
    alt: 'Live electronic music performance bathed in vivid red stage light',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.33__1__db0789a6.jpeg',
    alt: 'Candlelit wood-fired pizza and sangria at an evening garden cafe',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.34__1__4424805a.jpeg',
    alt: 'Reading The Forest of Enchantments on a Kindle surrounded by garden greenery',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.33__4__146188d6.jpeg',
    alt: 'Warm peach dahlias blooming in morning balcony sunlight',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.32_dafc6c10.jpeg',
    alt: 'Peaceful mountain lake dotted with colorful rowboats between pine hills',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.34__3__d8cc452f.jpeg',
    alt: 'Golden sunset glow peeking behind tall leafy silhouettes',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.34__2__a4b6a21b.jpeg',
    alt: 'Late night Kindle highlight from The Palace of Illusions',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-08-03_at_17.50.34__5__9c22043b.jpeg',
    alt: 'Quiet red-earth forest walking trail under soft morning sky',
  },
];

const WORLD_TOUR_PASSES = [
  {
    code: 'ESP',
    city: 'VALENCIA',
    country: 'SPAIN',
    gate: '01',
    year: '2022',
    seat: 'Seat 03C',
    coordsLat: '39.4699° N',
    coordsLng: '0.3763° W',
    memory: 'Sketching Moorish ceramic patterns and sipping horchata along Malvarrosa.',
    takeaway: 'Warm terracotta + sky contrast',
  },
  {
    code: 'NLD',
    city: 'AMSTERDAM',
    country: 'NETHERLANDS',
    gate: '02',
    year: '2022',
    seat: 'Seat 04A',
    coordsLat: '52.3676° N',
    coordsLng: '4.9041° E',
    memory: 'Cycling past canal house facades and visiting small indie bookshops.',
    takeaway: 'Tight Dutch editorial grid systems',
  },
  {
    code: 'FRA',
    city: 'PARIS',
    country: 'FRANCE',
    gate: '03',
    year: '2022',
    seat: 'Seat 01B',
    coordsLat: '48.8566° N',
    coordsLng: '2.3522° E',
    memory: 'Afternoon espresso in Le Marais watching street typography come alive.',
    takeaway: 'Unhurried serif rhythm & poise',
  },
  {
    code: 'ESP',
    city: 'BARCELONA',
    country: 'SPAIN',
    gate: '04',
    year: '2022',
    seat: 'Seat 06C',
    coordsLat: '41.3874° N',
    coordsLng: '2.1686° E',
    memory: 'Golden sunlight pouring through Gaudí curves and mosaic courtyards.',
    takeaway: 'Organic curves inside structured frames',
  },
  {
    code: 'NYC',
    city: 'NEW YORK',
    country: 'UNITED STATES',
    gate: '05',
    year: '2023',
    seat: 'Seat 09A',
    coordsLat: '40.7128° N',
    coordsLng: '74.0060° W',
    memory: 'Golden hour walks across Brooklyn Bridge and late-night gallery hopping in SoHo.',
    takeaway: 'Bold contrast & kinetic pacing',
  },
  {
    code: 'MCO',
    city: 'ORLANDO',
    country: 'UNITED STATES',
    gate: '06',
    year: '2023',
    seat: 'Seat 11C',
    coordsLat: '28.5383° N',
    coordsLng: '81.3792° W',
    memory: 'Pure childlike wonder studying world-building details and seamless guest flows.',
    takeaway: 'Delight engineered into every touchpoint',
  },
  {
    code: 'MIA',
    city: 'MIAMI',
    country: 'UNITED STATES',
    gate: '07',
    year: '2023',
    seat: 'Seat 05F',
    coordsLat: '25.7617° N',
    coordsLng: '80.1918° W',
    memory: 'Art Deco pastels lining Ocean Drive and vibrant murals tucked through Wynwood.',
    takeaway: 'Sunlit color confidence & playful geometry',
  },
  {
    code: 'HND',
    city: 'HONDURAS',
    country: 'CENTRAL AMERICA',
    gate: '08',
    year: '2024',
    seat: 'Seat 07A',
    coordsLat: '14.0723° N',
    coordsLng: '87.1921° W',
    memory: 'Lush tropical coastlines, vivid turquoise reefs, and unhurried island mornings.',
    takeaway: 'Natural calm & vibrant organic palettes',
  },
  {
    code: 'AGP',
    city: 'MÁLAGA',
    country: 'SPAIN',
    gate: '09',
    year: '2026',
    seat: 'Seat 02A',
    coordsLat: '36.7213° N',
    coordsLng: '4.4214° W',
    memory: 'Sunlit Andalusian rooftops, seaside promenades, and coastal tapas along the Mediterranean.',
    takeaway: 'Luminous calm & coastal clarity',
  },
];

export function AboutView({ onNavigate }: AboutViewProps) {
  const { openWindow } = useOs();
  const [flippedWorkIds, setFlippedWorkIds] = useState<Record<string, boolean>>({});
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [ytStatus, setYtStatus] = useState<YouTubePlaybackStatus>('paused');
  const [factIdx, setFactIdx] = useState(0);
  const [marqueeOffset, setMarqueeOffset] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);

  // My World Tour engaging state (stamps persisted in localStorage)
  const [activeStopIdx, setActiveStopIdx] = useState(0);
  const [flippedPasses, setFlippedPasses] = useState<Record<number, boolean>>({});
  const [stampedPasses, setStampedPasses] = useState<Record<number, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem('sakshi_world_tour_stamps');
      return saved ? (JSON.parse(saved) as Record<number, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const worldTourRef = useRef<HTMLDivElement>(null);
  const passCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeTrackRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('sakshi_world_tour_stamps', JSON.stringify(stampedPasses));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [stampedPasses]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % LIFESTYLE_PHOTOS.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + LIFESTYLE_PHOTOS.length) % LIFESTYLE_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx]);

  useEffect(() => {
    return () => {
      youtubeAudioController.destroy();
    };
  }, []);

  const startTrackPlayback = (track: RotationTrack, fromClick = false) => {
    activeTrackRef.current = track.id;
    setPlayingTrackId(track.id);
    setYtStatus('loading');

    void youtubeAudioController.init('yt-rotation-player').then(() => {
      if (activeTrackRef.current !== track.id) return;
      youtubeAudioController.play(
        track.videoId,
        track.startSeconds,
        (status) => {
          if (activeTrackRef.current !== track.id) return;
          setYtStatus(status);
        },
        fromClick,
      );
    });
  };

  const stopTrackPlayback = () => {
    activeTrackRef.current = null;
    setPlayingTrackId(null);
    setYtStatus('paused');
    youtubeAudioController.pause();
  };

  const getCardScrollLeft = (container: HTMLDivElement, idx: number) => {
    const card = passCardRefs.current[idx];
    if (!card) return idx * 252;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    return Math.max(0, Math.round(cardRect.left - containerRect.left + container.scrollLeft));
  };

  const getNearestStopIdx = (container: HTMLDivElement) => {
    const current = container.scrollLeft;
    let nearest = 0;
    let minDist = Infinity;
    for (let i = 0; i < WORLD_TOUR_PASSES.length; i++) {
      const target = getCardScrollLeft(container, i);
      const dist = Math.abs(target - current);
      if (dist < minDist) {
        minDist = dist;
        nearest = i;
      }
    }
    return nearest;
  };

  const handleTourScroll = () => {
    const container = worldTourRef.current;
    if (!container) return;
    const nearest = getNearestStopIdx(container);
    setActiveStopIdx((prev) => (prev === nearest ? prev : nearest));
  };

  const scrollToStop = (index: number) => {
    const clamped = Math.max(0, Math.min(WORLD_TOUR_PASSES.length - 1, index));
    setActiveStopIdx(clamped);
    const container = worldTourRef.current;
    if (!container) return;

    if (clamped === 0) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }

    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const targetLeft = Math.min(maxScroll, getCardScrollLeft(container, clamped));
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const handleTourLeft = () => {
    const container = worldTourRef.current;
    if (!container) return;
    const currentScroll = container.scrollLeft;
    if (currentScroll <= 8) {
      scrollToStop(0);
      return;
    }
    // Step cleanly to the first card whose start position sits meaningfully left of current scroll
    const stepTarget = Math.max(0, currentScroll - 252);
    let targetIdx = 0;
    for (let i = WORLD_TOUR_PASSES.length - 1; i >= 0; i--) {
      if (getCardScrollLeft(container, i) <= currentScroll - 20) {
        targetIdx = i;
        break;
      }
    }
    const targetLeft = Math.min(stepTarget, getCardScrollLeft(container, targetIdx));
    setActiveStopIdx(targetIdx);
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const handleTourRight = () => {
    const container = worldTourRef.current;
    if (!container) return;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    if (container.scrollLeft >= maxScroll - 8) {
      scrollToStop(0);
      return;
    }
    const nearest = getNearestStopIdx(container);
    const nextIdx = Math.min(WORLD_TOUR_PASSES.length - 1, nearest + 1);
    const targetLeft = Math.min(maxScroll, Math.max(container.scrollLeft + 252, getCardScrollLeft(container, nextIdx)));
    setActiveStopIdx(nextIdx);
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const currentFact = RANDOM_FACTS[factIdx] ?? RANDOM_FACTS[0];
  const stampedCount = Object.values(stampedPasses).filter(Boolean).length;
  const activeTrack = ROTATION_TRACKS.find((t) => t.id === playingTrackId) ?? null;

  return (
    <div className="space-y-5 overflow-x-clip">
      {/* Offscreen YouTube IFrame API mount (kept at top-left so it never adds bottom scroll space) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 -z-10 h-[200px] w-[200px] opacity-[0.001] overflow-hidden"
      >
        <div id="yt-rotation-player" />
      </div>

      {/* Header */}
      <header>
        <h1 className="font-serif text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
          About Me
        </h1>
      </header>

      {/* Row 1: Hey, I'm Sakshi + Working with me */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Dark Bio Card */}
        <section className="relative lg:col-span-6 min-w-0 rounded-[24px] bg-[#081C13] p-6 sm:p-7 text-white flex flex-col justify-between shadow-[0_12px_32px_rgba(8,28,19,0.12)] overflow-hidden">
          <div className="flow-root">
            {/* Pinned Animated GIF */}
            <div className="float-right ml-4 mb-2 mt-0.5 relative z-10 rotate-[2.5deg] hover:rotate-0 transition-transform duration-300">
              <span
                aria-hidden="true"
                className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 h-3 w-3 rounded-full bg-[#DF5B4E] shadow-[0_2px_4px_rgba(0,0,0,0.45)] ring-1 ring-white/40"
              />
              <div className="w-[92px] sm:w-[108px] rounded-[6px] border border-[#FAF8F3]/85 overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.38)] bg-[#081C13]">
                <img
                  src="/assets/about/sakshi_polaroid.gif"
                  alt="Animated moments from Sakshi's travels and work"
                  className="w-full aspect-[5/6] object-cover block"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 min-w-0">
              <div className="shrink-0">
                <AnimatedLogo size="md" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-[21px] sm:text-[24px] font-semibold tracking-tight text-white leading-[1.25]">
                  Hey, I&apos;m{' '}
                  <span className="font-signature font-normal text-[32px] sm:text-[38px] tracking-[-0.03em] leading-[1.15] inline-block ml-1 pr-1">
                    Sakshi
                  </span>
                </h2>
                <div className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/60">
                  Product Design Leader
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3.5 text-[13.5px] sm:text-[14px] leading-relaxed text-white/85">
              <p>
                13+ years as a Product Design Leader across B2B SaaS, enterprise platforms, design
                systems, and consumer products. Design is not just how things look — it&apos;s how
                they work and make people feel.
              </p>
              <p>
                I care deeply about craft, accessibility, clarity, and UX mentorship. AI hasn&apos;t
                scared me — it&apos;s fueled me to sharpen my skills, build thoughtful AI UX
                workflows, and ship more than ever.
              </p>
              <p className="text-white/75 pt-0.5">
                Thanks for being here <span aria-hidden="true">💚</span>
              </p>
            </div>
          </div>

          <div className="mt-6 clear-both flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openWindow('about-txt')}
              data-cursor="More info"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0B1F16] hover:bg-[#F4F1EA] transition-colors whitespace-nowrap"
            >
              <Info className="h-4 w-4" />
              <span>More Info</span>
            </button>

            <a
              href="https://www.linkedin.com/in/sakshi-bhardwaj/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Sakshi Bhardwaj, Product Design Leader on LinkedIn"
              data-cursor="LinkedIn"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/6 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-white/14 transition-colors whitespace-nowrap"
            >
              <Linkedin className="h-4 w-4 text-[#A8CBE4]" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </section>

        {/* Right: Working with me — 3D Flip Cards */}
        <section className="lg:col-span-6 min-w-0 rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-6 flex flex-col">
          <h2 className="font-serif text-[23px] sm:text-[26px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            Working with me
          </h2>

          <div className="mt-4 flex flex-col gap-2.5 flex-1">
            {WORKING_WITH_ME.map((item) => {
              const Icon = item.icon;
              const isFlipped = Boolean(flippedWorkIds[item.id]);

              return (
                <div
                  key={item.id}
                  onClick={() =>
                    setFlippedWorkIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFlippedWorkIds((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }));
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cursor="Flip"
                  className={`flip-perspective flip-card-x min-h-[68px] sm:min-h-[58px] flex-1 w-full cursor-pointer focus:outline-none ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  <div className="flip-card-inner h-full w-full">
                    {/* Front Face */}
                    <div className="flip-face absolute inset-0 rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] px-3.5 sm:px-4 flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <Icon
                          className="h-4 w-4 shrink-0"
                          style={{ color: item.iconColor }}
                        />
                        <span className="text-[13px] sm:text-[13.5px] font-medium text-[#1A1A18] truncate">
                          {item.title}
                        </span>
                      </div>
                      <span className="rounded-lg border border-[#E5E0D5] bg-white px-2 sm:px-2.5 py-1 text-[10.5px] sm:text-[11px] font-medium text-[#7A756B] whitespace-nowrap shrink-0">
                        <span className="hidden [@media(hover:hover)]:inline">Hover</span>
                        <span className="inline [@media(hover:hover)]:hidden">Tap</span>
                      </span>
                    </div>

                    {/* Back Face */}
                    <div className="flip-face flip-face-back-x absolute inset-0 rounded-2xl bg-[#081C13] px-4 sm:px-5 flex items-center shadow-md">
                      <p className="text-[11.5px] sm:text-[13px] leading-snug text-white/95 line-clamp-3 sm:line-clamp-2">
                        {item.quote}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Row 2: On Rotation (Full-Width Single Row) */}
      <section
        id="on-rotation"
        className="scroll-mt-20 rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <div>
            <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
              On Rotation
            </h2>
            <p className="text-[12.5px] text-[#6B675E] h-[20px] leading-[20px] overflow-hidden">
              {activeTrack ? (
                ytStatus === 'blocked'
                  ? `Tap ${activeTrack.title} to enable audio`
                  : ytStatus === 'error'
                    ? `Unable to play ${activeTrack.title} — try another tape`
                    : ytStatus === 'loading'
                      ? `Loading: ${activeTrack.title} — ${activeTrack.artist}…`
                      : `Rolling: ${activeTrack.title} — ${activeTrack.artist}`
              ) : (
                <>
                  What I&apos;m listening to lately ·{' '}
                  <span className="hidden [@media(hover:hover)]:inline">hover or click to play</span>
                  <span className="inline [@media(hover:hover)]:hidden">tap to play</span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-5">
          {ROTATION_TRACKS.map((track) => {
            const isSelected = playingTrackId === track.id;
            const isRolling = isSelected && (ytStatus === 'playing' || ytStatus === 'loading');
            const thumbUrl = `https://i.ytimg.com/vi/${track.videoId}/hqdefault.jpg`;

            return (
              <div
                key={track.id}
                onMouseEnter={() => startTrackPlayback(track, false)}
                onMouseLeave={stopTrackPlayback}
                onClick={() => {
                  if (isSelected && ytStatus === 'playing') {
                    stopTrackPlayback();
                  } else {
                    startTrackPlayback(track, true);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isSelected && ytStatus === 'playing') {
                      stopTrackPlayback();
                    } else {
                      startTrackPlayback(track, true);
                    }
                  }
                }}
                data-cursor={isRolling ? 'Rolling' : 'Play'}
                role="button"
                tabIndex={0}
                onFocus={() => startTrackPlayback(track, false)}
                onBlur={stopTrackPlayback}
                className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-2xl p-2 cursor-pointer"
              >
                {/* Rolling Cassette / Reel Disc */}
                <div
                  className={`relative h-24 w-24 sm:h-[104px] sm:w-[104px] rounded-full shadow-md border-4 border-[#1A1A18]/90 flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105 ${
                    isRolling ? 'animate-vinyl-spin ring-4 ring-[#2F5BFF]/25' : ''
                  }`}
                  style={{ background: track.bg }}
                >
                  <img
                    src={thumbUrl}
                    alt={`${track.title} artwork`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-2 rounded-full border border-white/25 pointer-events-none" />
                  <div className="absolute inset-5 rounded-full border border-white/20 pointer-events-none" />
                  <div
                    className="relative z-10 h-8 w-8 rounded-full border-2 border-[#1A1A18] flex items-center justify-center shadow-inner"
                    style={{ backgroundColor: track.accent }}
                  >
                    <div className="relative h-3.5 w-3.5 rounded-full bg-[#1A1A18]">
                      <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-1 w-0.5 bg-[#1A1A18]" />
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-0.5 bg-[#1A1A18]" />
                      <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-0.5 w-1 bg-[#1A1A18]" />
                      <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-0.5 w-1 bg-[#1A1A18]" />
                    </div>
                  </div>
                </div>

                {/* Fixed-height title row */}
                <div className="mt-3 h-[20px] flex items-center justify-center gap-1.5 w-full">
                  <span
                    className={`inline-flex items-end gap-0.5 h-3 w-3 shrink-0 transition-opacity duration-150 ${
                      isRolling ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="w-0.5 h-full bg-[#2F5BFF] animate-eq-1 rounded-full" />
                    <span className="w-0.5 h-full bg-[#2F5BFF] animate-eq-2 rounded-full" />
                    <span className="w-0.5 h-full bg-[#2F5BFF] animate-eq-3 rounded-full" />
                  </span>
                  <span className="text-[13px] font-semibold text-[#1A1A18] truncate">
                    {track.title}
                  </span>
                </div>
                <div className="h-[17px] text-[11.5px] text-[#6B675E] truncate w-full">
                  {track.artist}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Row 3: Random Facts + When I'm Not Designing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Left Dark Card: Some Random facts about me */}
        <section className="rounded-[24px] bg-[#081C13] p-6 sm:p-7 text-white flex flex-col justify-between min-h-[264px] shadow-[0_12px_32px_rgba(8,28,19,0.12)]">
          <div>
            <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-white leading-tight">
              Some Random facts about me
            </h2>
            <div className="mt-3 font-mono text-[12px] text-white/55 tabular-nums">
              {currentFact.num}
            </div>
            <p
              key={currentFact.num}
              className="animate-modal-enter mt-2.5 text-[21px] sm:text-[23px] font-semibold leading-snug text-white max-w-md"
            >
              {currentFact.text}
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setFactIdx((i) => (i + 1) % RANDOM_FACTS.length)}
              aria-label="Next random fact"
              data-cursor="Shuffle"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Shuffle className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Right Light Card: When I'm Not Designing (10 Personal Photos) */}
        <section className="rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                When I&apos;m Not Designing
              </h2>
              <p className="text-[12px] text-[#6B675E]">
                <span className="hidden [@media(hover:hover)]:inline">
                  Hover to pause · click any photo to expand
                </span>
                <span className="inline [@media(hover:hover)]:hidden">
                  Tap any photo to expand
                </span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setMarqueeOffset(
                    (o) => (o - 1 + LIFESTYLE_PHOTOS.length) % LIFESTYLE_PHOTOS.length,
                  )
                }
                aria-label="Previous photo"
                className="h-8 w-8 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] flex items-center justify-center text-[#4F4D46] hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setMarqueeOffset((o) => (o + 1) % LIFESTYLE_PHOTOS.length)
                }
                aria-label="Next photo"
                className="h-8 w-8 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] flex items-center justify-center text-[#4F4D46] hover:bg-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="group relative mt-4 overflow-hidden rounded-2xl"
            onMouseEnter={() => setIsGalleryPaused(true)}
            onMouseLeave={() => setIsGalleryPaused(false)}
          >
            <div
              className={`animate-about-marquee gap-3 ${
                isGalleryPaused ? 'marquee-paused' : ''
              }`}
            >
              {[...LIFESTYLE_PHOTOS, ...LIFESTYLE_PHOTOS].map((_, idx) => {
                const realIndex = (idx + marqueeOffset) % LIFESTYLE_PHOTOS.length;
                const shifted = LIFESTYLE_PHOTOS[realIndex];
                return (
                  <button
                    key={`${shifted.src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(realIndex)}
                    data-cursor="Expand"
                    aria-label={`View photo: ${shifted.alt}`}
                    className="relative h-[188px] w-[138px] shrink-0 overflow-hidden rounded-2xl border border-[#DFD9CC] bg-[#EAE5DA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
                  >
                    <img
                      src={shifted.src}
                      alt={shifted.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Row 4: My World Tour (Full-Width Final Section) */}
      <section className="rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
              My World Tour
            </h2>
            <p className="text-[12.5px] text-[#6B675E]">
              {WORLD_TOUR_PASSES.length} destinations · {stampedCount} stamped · click a pass to flip for postcard note
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToStop(0)}
              data-cursor="First"
              className="rounded-full border border-[#DFD9CC] bg-[#FAF8F4] px-3 py-1.5 text-[11.5px] font-medium text-[#4F4D46] hover:bg-white transition-colors whitespace-nowrap"
            >
              First stop
            </button>
            <button
              type="button"
              onClick={handleTourLeft}
              aria-label="Scroll left to previous or first boarding pass"
              data-cursor="Prev"
              className="h-8 w-8 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] flex items-center justify-center text-[#4F4D46] hover:bg-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleTourRight}
              aria-label="Scroll right to next boarding pass"
              data-cursor="Next"
              className="h-8 w-8 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] flex items-center justify-center text-[#4F4D46] hover:bg-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Boarding Pass Strip */}
        <div
          ref={worldTourRef}
          onScroll={handleTourScroll}
          className="relative mt-4 flex gap-4 overflow-x-auto pb-1 scroll-smooth snap-x snap-mandatory"
        >
          {WORLD_TOUR_PASSES.map((pass, idx) => {
            const isFlipped = Boolean(flippedPasses[idx]);
            const isStamped = Boolean(stampedPasses[idx]);
            const isFocused = activeStopIdx === idx;

            return (
              <div
                key={`${pass.code}-${pass.city}`}
                ref={(el) => {
                  passCardRefs.current[idx] = el;
                }}
                onClick={() => {
                  setActiveStopIdx(idx);
                  setFlippedPasses((prev) => ({ ...prev, [idx]: !prev[idx] }));
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStopIdx(idx);
                    setFlippedPasses((prev) => ({ ...prev, [idx]: !prev[idx] }));
                  }
                }}
                data-cursor={isFlipped ? 'Ticket' : 'Postcard'}
                className={`flip-perspective flip-card-y w-[224px] sm:w-[236px] h-[248px] shrink-0 snap-start cursor-pointer focus:outline-none ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                <div className="flip-card-inner h-full w-full">
                  {/* Front: Classic Boarding Pass */}
                  <div
                    className={`flip-face absolute inset-0 rounded-2xl border bg-white overflow-hidden flex flex-col justify-between transition-shadow ${
                      isFocused
                        ? 'border-[#2F5BFF] shadow-md'
                        : 'border-[#E2DCD0] hover:shadow-sm'
                    }`}
                  >
                    <div className="relative p-4 pb-3">
                      {isStamped && (
                        <div className="pointer-events-none absolute right-3 top-3 rotate-[-12deg] rounded-full border-2 border-[#116A47]/45 px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-widest uppercase text-[#116A47]/70">
                          Visited
                        </div>
                      )}
                      <div className="text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#8A857A]">
                        Boarding Pass
                      </div>
                      <div className="mt-1.5 text-[23px] font-bold tracking-tight text-[#2F5BFF] leading-none uppercase truncate">
                        {pass.city}
                      </div>
                      <div className="mt-1 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#757168] truncate">
                        {pass.country}
                      </div>

                      <div className="mt-3.5 pt-3 border-t border-dashed border-[#DFD9CC] space-y-2">
                        <div>
                          <div className="text-[8.5px] uppercase tracking-wider text-[#8E897E]">
                            Passenger
                          </div>
                          <div className="text-[11px] font-semibold text-[#1A1A18] tracking-wide">
                            SAKSHI BHARDWAJ
                          </div>
                        </div>

                        <div className="flex items-end justify-between text-[10px]">
                          <div>
                            <div className="text-[8.5px] uppercase tracking-wider text-[#8E897E]">
                              Gate · Year
                            </div>
                            <div className="font-mono font-medium text-[#1A1A18] tabular-nums">
                              {pass.gate} &nbsp; {pass.year}
                            </div>
                          </div>
                          <div className="text-[10.5px] font-medium text-[#524F47] tabular-nums">
                            {pass.seat}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Blue Coordinates Footer */}
                    <div className="bg-[#2F5BFF] px-4 py-2.5 text-white flex items-center justify-between">
                      <div>
                        <div className="text-[8.5px] uppercase tracking-wider text-white/75">
                          Coordinates
                        </div>
                        <div className="font-mono text-[10px] font-medium tabular-nums leading-tight">
                          {pass.coordsLat}
                          <br />
                          {pass.coordsLng}
                        </div>
                      </div>
                      <Plane className="h-4 w-4 text-white/85" />
                    </div>
                  </div>

                  {/* Back: Postcard Memory & Passport Stamp */}
                  <div className="flip-face flip-face-back-y absolute inset-0 rounded-2xl bg-[#081C13] text-white p-4 flex flex-col justify-between shadow-md border border-[#1E3A2B]">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#A8CBE4]">
                        <span>{pass.city}</span>
                        <span>{pass.year}</span>
                      </div>
                      <p className="mt-3 font-serif text-[17px] leading-snug text-white">
                        &ldquo;{pass.memory}&rdquo;
                      </p>
                      <div className="mt-3 rounded-xl bg-white/8 px-3 py-2 text-[11px] text-white/80">
                        <span className="text-[#D99A26] font-medium">Craft note: </span>
                        {pass.takeaway}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setStampedPasses((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }));
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                          isStamped
                            ? 'bg-[#E3F4EB] text-[#116A47]'
                            : 'bg-white/12 text-white hover:bg-white/20'
                        }`}
                      >
                        <Stamp className="h-3 w-3" />
                        <span>{isStamped ? 'Stamped' : 'Stamp Pass'}</span>
                      </button>
                      <span className="text-[10px] text-white/55">Click to flip</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Photo Lightbox Modal for When I'm Not Designing */}
      {lightboxIdx !== null && LIFESTYLE_PHOTOS[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded lifestyle photo"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0B1F16]/82 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter relative w-full max-w-[680px] rounded-[24px] border border-white/15 bg-[#12261C] p-3 sm:p-4 text-white shadow-2xl"
          >
            <div className="relative overflow-hidden rounded-[18px] bg-[#0B1F16] flex items-center justify-center max-h-[70vh]">
              <img
                src={LIFESTYLE_PHOTOS[lightboxIdx].src}
                alt={LIFESTYLE_PHOTOS[lightboxIdx].alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <p className="text-[13px] text-white/90 truncate">
                  {LIFESTYLE_PHOTOS[lightboxIdx].alt}
                </p>
                <p className="font-mono text-[10.5px] text-white/55 tabular-nums">
                  {lightboxIdx + 1} / {LIFESTYLE_PHOTOS.length}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + LIFESTYLE_PHOTOS.length) % LIFESTYLE_PHOTOS.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="h-8 w-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % LIFESTYLE_PHOTOS.length)}
                  aria-label="Next photo"
                  className="h-8 w-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo"
                  className="ml-1 h-8 w-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
