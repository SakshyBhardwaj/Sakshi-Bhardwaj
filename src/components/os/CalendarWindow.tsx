import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useOs } from './OsContext';

type EventKind = 'open' | 'deep' | 'ritual' | 'life';

interface CalendarEventBlock {
  dayIndex: number; // 0 = Sun, 1 = Mon, ... 6 = Sat
  startHour: number; // decimal hour, e.g. 9.5 = 9:30 AM
  endHour: number;
  title: string;
  subtitle?: string;
  kind: EventKind;
}

const HOUR_START = 9;
const HOUR_END = 18;
const HOUR_HEIGHT = 56;
const HOURS = Array.from({ length: HOUR_END - HOUR_START + 1 }, (_, i) => HOUR_START + i);
const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MINI_WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

type TimezoneId = 'IST' | 'UK' | 'ET' | 'PT';

interface TimezoneOption {
  id: TimezoneId;
  label: string;
  iana: string;
  shortName: string;
}

const TIMEZONES: TimezoneOption[] = [
  { id: 'IST', label: 'IST', iana: 'Asia/Kolkata', shortName: 'India GMT+5:30' },
  { id: 'UK', label: 'UK', iana: 'Europe/London', shortName: 'London' },
  { id: 'ET', label: 'US ET', iana: 'America/New_York', shortName: 'New York' },
  { id: 'PT', label: 'US PT', iana: 'America/Los_Angeles', shortName: 'San Francisco' },
];

/**
 * Returns the hour offset of `targetIana` minus IST (Asia/Kolkata) for a given calendar date.
 */
function getHourDeltaFromIst(date: Date, targetIana: string): number {
  if (targetIana === 'Asia/Kolkata') return 0;
  // Build a UTC reference timestamp at 12:00 UTC on that date so DST transitions are accurate
  const refUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const toMinutes = (tz: string) => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour12: false,
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).formatToParts(new Date(refUtc));
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? 0);
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const refDay = new Date(refUtc).getUTCDate();
    const dayShift = day === refDay ? 0 : day > refDay || (refDay > 25 && day < 5) ? 1 : -1;
    return dayShift * 1440 + hour * 60 + minute;
  };
  return (toMinutes(targetIana) - toMinutes('Asia/Kolkata')) / 60;
}

const WEEKLY_TEMPLATE: CalendarEventBlock[] = [
  // Monday
  { dayIndex: 1, startHour: 9, endHour: 9.5, title: 'Open chat', kind: 'open' },
  { dayIndex: 1, startHour: 9.5, endHour: 10.5, title: 'Design crit', kind: 'ritual' },
  { dayIndex: 1, startHour: 10.5, endHour: 12.5, title: 'Open chat', kind: 'open' },
  { dayIndex: 1, startHour: 12.5, endHour: 13.5, title: 'Lunch 🍜', kind: 'life' },
  { dayIndex: 1, startHour: 15.5, endHour: 18, title: 'Open chat', kind: 'open' },
  // Tuesday
  {
    dayIndex: 2,
    startHour: 9,
    endHour: 11.5,
    title: 'Deep work',
    subtitle: 'no meetings, phone in a drawer',
    kind: 'deep',
  },
  { dayIndex: 2, startHour: 11.5, endHour: 16, title: 'Open chat', kind: 'open' },
  { dayIndex: 2, startHour: 16, endHour: 17, title: 'Usability test', kind: 'ritual' },
  { dayIndex: 2, startHour: 17, endHour: 18, title: 'Open chat', kind: 'open' },
  // Wednesday
  { dayIndex: 3, startHour: 9, endHour: 10, title: 'Open chat', kind: 'open' },
  { dayIndex: 3, startHour: 10, endHour: 11, title: 'Sprint review', kind: 'deep' },
  { dayIndex: 3, startHour: 11, endHour: 12.5, title: 'Open chat', kind: 'open' },
  { dayIndex: 3, startHour: 12.5, endHour: 13.5, title: 'Lunch 🍜', kind: 'life' },
  { dayIndex: 3, startHour: 13.5, endHour: 18, title: 'Open chat', kind: 'open' },
  // Thursday
  {
    dayIndex: 4,
    startHour: 9,
    endHour: 11,
    title: 'Deep work',
    subtitle: 'prototyping',
    kind: 'deep',
  },
  { dayIndex: 4, startHour: 11, endHour: 15.5, title: 'Open chat', kind: 'open' },
  {
    dayIndex: 4,
    startHour: 15.5,
    endHour: 16.5,
    title: 'Office hours',
    subtitle: 'design system Q&A',
    kind: 'ritual',
  },
  { dayIndex: 4, startHour: 16.5, endHour: 18, title: 'Open chat', kind: 'open' },
  // Friday
  { dayIndex: 5, startHour: 9, endHour: 11, title: 'Open chat', kind: 'open' },
  { dayIndex: 5, startHour: 11, endHour: 12, title: 'Design crit', kind: 'ritual' },
  { dayIndex: 5, startHour: 12, endHour: 15.5, title: 'Open chat', kind: 'open' },
  {
    dayIndex: 5,
    startHour: 15.5,
    endHour: 17,
    title: 'Deep work',
    subtitle: 'prototyping',
    kind: 'deep',
  },
  { dayIndex: 5, startHour: 17, endHour: 18, title: 'Open chat', kind: 'open' },
];

function getIstNow(): Date {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  return new Date(istString);
}

function startOfWeek(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatHourShort(hourDec: number): string {
  const normalized = ((hourDec % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const m = Math.round((normalized - h) * 60);
  const adjustedH = m === 60 ? (h + 1) % 24 : h;
  const adjustedM = m === 60 ? 0 : m;
  const suffix = adjustedH >= 12 ? 'PM' : 'AM';
  const h12 = adjustedH % 12 === 0 ? 12 : adjustedH % 12;
  return adjustedM === 0
    ? `${h12} ${suffix}`
    : `${h12}:${String(adjustedM).padStart(2, '0')} ${suffix}`;
}

function formatRange(start: number, end: number): string {
  return `${formatHourShort(start)} – ${formatHourShort(end)}`;
}

function getKindStyles(kind: EventKind, isPast: boolean): string {
  if (kind === 'open') {
    return isPast
      ? 'bg-[#F0F7F3] dark:bg-[#172820]/60 border-l-[#9ED5B8] dark:border-l-[#3E7A5C] text-[#6E8B7B] dark:text-white/45'
      : 'bg-[#E5F5EC] dark:bg-[#153325] border-l-[#22A06B] text-[#113A27] dark:text-[#D1F5E2] hover:bg-[#D5EFE1] dark:hover:bg-[#1B4230] cursor-pointer';
  }
  if (kind === 'ritual') {
    return 'bg-[#EDEBFA] dark:bg-[#23203A] border-l-[#6366F1] text-[#24214A] dark:text-[#E2E0FF]';
  }
  if (kind === 'life') {
    return 'bg-[#F4F1EA] dark:bg-[#2B261C] border-l-[#D99A26] text-[#2F271A] dark:text-[#F5E0B0]';
  }
  return 'bg-[#EDEDEB] dark:bg-[#26282E] border-l-[#71717A] text-[#232320] dark:text-white/85';
}

export function CalendarWindow({ onNotify }: { onNotify: (msg: string) => void }) {
  const { openWindow } = useOs();
  const [istNow, setIstNow] = useState<Date>(() => getIstNow());
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedTz, setSelectedTz] = useState<TimezoneId>('IST');

  useEffect(() => {
    const timer = window.setInterval(() => setIstNow(getIstNow()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const currentWeekStart = useMemo(() => {
    const base = startOfWeek(istNow);
    base.setDate(base.getDate() + weekOffset * 7);
    return base;
  }, [istNow, weekOffset]);

  const weekDays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(currentWeekStart);
        d.setDate(currentWeekStart.getDate() + i);
        return d;
      }),
    [currentWeekStart],
  );

  // Use Monday of the shown week as the display month/year anchor
  const anchorDate = weekDays[1] ?? weekDays[0];
  const monthLabel = anchorDate.toLocaleString('en-US', { month: 'long' });
  const yearLabel = anchorDate.getFullYear();

  const miniDays = useMemo(() => {
    const first = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), 1);
    const lastDay = new Date(anchorDate.getFullYear(), anchorDate.getMonth() + 1, 0).getDate();
    const leadingBlanks = first.getDay();
    const cells: Array<Date | null> = Array(leadingBlanks).fill(null);
    for (let d = 1; d <= lastDay; d++) {
      cells.push(new Date(anchorDate.getFullYear(), anchorDate.getMonth(), d));
    }
    return cells;
  }, [anchorDate]);

  const currentHourDec = istNow.getHours() + istNow.getMinutes() / 60;
  const showNowLine =
    weekDays.some((d) => isSameDay(d, istNow)) &&
    currentHourDec >= HOUR_START &&
    currentHourDec <= HOUR_END;
  const nowLineTopPx = (currentHourDec - HOUR_START) * HOUR_HEIGHT;

  const activeTz = useMemo(
    () => TIMEZONES.find((t) => t.id === selectedTz) ?? TIMEZONES[0],
    [selectedTz],
  );
  const hourDelta = useMemo(
    () => getHourDeltaFromIst(anchorDate, activeTz.iana),
    [anchorDate, activeTz.iana],
  );

  const handleBookSlot = (day: Date, event: CalendarEventBlock) => {
    const weekday = day.toLocaleString('en-US', { weekday: 'long' });
    const shortMonth = day.toLocaleString('en-US', { month: 'short' });
    const dayNum = day.getDate();
    const istRange = formatRange(event.startHour, event.endHour);
    const localDelta = getHourDeltaFromIst(day, activeTz.iana);
    const localRange = formatRange(event.startHour + localDelta, event.endHour + localDelta);
    const slotLabel =
      selectedTz === 'IST'
        ? `${istRange} IST`
        : `${localRange} ${activeTz.label} (${istRange} IST)`;

    openWindow('mail', {
      mailSubject: `Intro chat — ${weekday}, ${shortMonth} ${dayNum} (${slotLabel})`,
      mailBody: `Hi Sakshi,\n\nI'd love to grab your ${weekday}, ${shortMonth} ${dayNum} slot (${slotLabel}) for a quick intro chat.\n\nWhat I'd like to talk about: `,
    });
    onNotify(`Drafted intro chat email for ${weekday}, ${shortMonth} ${dayNum}`);
  };

  const jumpToDate = (date: Date) => {
    const targetStart = startOfWeek(date);
    const todayStart = startOfWeek(istNow);
    const diffDays = Math.round((targetStart.getTime() - todayStart.getTime()) / 86400000);
    setWeekOffset(Math.round(diffDays / 7));
  };

  return (
    <div className="flex flex-col md:flex-row bg-white dark:bg-[#181A20] text-[#1A1A18] dark:text-white min-h-[500px] sm:h-[580px]">
      {/* Left Sidebar: Mini Month + Legend + Note Card */}
      <aside className="w-full md:w-[228px] shrink-0 border-b md:border-b-0 md:border-r border-black/8 dark:border-white/10 bg-[#F7F6F3] dark:bg-[#14161B] p-4 flex flex-col justify-between gap-5">
        <div className="space-y-5">
          {/* Mini Month Header */}
          <div>
            <div className="flex items-baseline justify-between px-1 mb-2.5">
              <span className="text-[13.5px] font-semibold tracking-tight">{monthLabel}</span>
              <span className="text-[13px] font-normal text-[#7A7770] dark:text-white/45 tabular-nums">
                {yearLabel}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {MINI_WEEKDAYS.map((wd, idx) => (
                <span
                  key={`${wd}-${idx}`}
                  className="text-[10px] font-medium text-[#8C8880] dark:text-white/40 pb-1"
                >
                  {wd}
                </span>
              ))}
              {miniDays.map((date, idx) => {
                if (!date) return <span key={`blank-${idx}`} />;
                const isToday = isSameDay(date, istNow);
                const inShownWeek = weekDays.some((wd) => isSameDay(wd, date));
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    onClick={() => jumpToDate(date)}
                    className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-medium tabular-nums transition-colors ${
                      isToday
                        ? 'bg-[#FF453A] text-white font-semibold'
                        : inShownWeek
                          ? 'bg-black/8 dark:bg-white/12 text-[#1A1A18] dark:text-white'
                          : 'text-[#3A3832] dark:text-white/75 hover:bg-black/6 dark:hover:bg-white/10'
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Legend */}
          <ul className="space-y-2 px-1 text-[12px] font-medium text-[#2F2E2A] dark:text-white/82">
            {[
              { color: '#22A06B', label: 'Open for an intro chat' },
              { color: '#71717A', label: 'Deep work' },
              { color: '#6366F1', label: 'Team rituals' },
              { color: '#D99A26', label: 'Life stuff' },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-[3px] shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Grab a Green Slot Card */}
        <div className="rounded-2xl border border-black/6 dark:border-white/10 bg-white dark:bg-[#1E2128] p-3.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)] space-y-1">
          <div className="text-[12.5px] font-semibold text-[#1A1A18] dark:text-white">
            Grab a green slot ✦
          </div>
          <p className="text-[11.5px] leading-relaxed text-[#6B675E] dark:text-white/60">
            Tap a green slot to email me that time. Showing{' '}
            <span className="font-medium text-[#1A1A18] dark:text-white">{activeTz.shortName}</span>{' '}
            hours — flexible for global teams.
          </p>
        </div>
      </aside>

      {/* Right Main Week Schedule */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {/* Week Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-3 border-b border-black/6 dark:border-white/8 shrink-0">
          <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] leading-none">
            <span>{monthLabel}</span>{' '}
            <span className="font-normal text-[#8E8A82] dark:text-white/45 tabular-nums">
              {yearLabel}
            </span>
          </h2>
          <div className="flex flex-wrap items-center justify-end gap-2 shrink-0">
            <div
              role="group"
              aria-label="View times in timezone"
              className="inline-flex items-center rounded-lg border border-black/8 dark:border-white/12 bg-[#F4F1EA] dark:bg-white/6 p-0.5"
            >
              {TIMEZONES.map((tz) => {
                const isActive = selectedTz === tz.id;
                return (
                  <button
                    key={tz.id}
                    type="button"
                    onClick={() => setSelectedTz(tz.id)}
                    aria-pressed={isActive}
                    className={`rounded-md px-2 py-1 text-[10.5px] font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-white dark:bg-[#2A2E38] text-[#1A1A18] dark:text-white shadow-xs'
                        : 'text-[#6B675E] dark:text-white/55 hover:text-[#1A1A18] dark:hover:text-white'
                    }`}
                  >
                    {tz.label}
                  </button>
                );
              })}
            </div>
            <div className="inline-flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w - 1)}
                aria-label="Previous week"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#5D5A52] dark:text-white/70 hover:bg-black/6 dark:hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setWeekOffset(0)}
                className="rounded-lg bg-[#EFECE6] dark:bg-white/10 px-3 py-1 text-[12px] font-semibold text-[#1A1A18] dark:text-white hover:bg-[#E5E1D9] dark:hover:bg-white/16 transition-colors"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w + 1)}
                aria-label="Next week"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#5D5A52] dark:text-white/70 hover:bg-black/6 dark:hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable 7-Day Grid */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-[600px]">
            {/* Sticky Day Columns Header */}
            <div className="sticky top-0 z-20 grid grid-cols-[56px_repeat(7,1fr)] bg-white/95 dark:bg-[#181A20]/95 backdrop-blur-sm border-b border-black/8 dark:border-white/10 py-2.5">
              <div />
              {weekDays.map((day, idx) => {
                const isToday = isSameDay(day, istNow);
                return (
                  <div key={day.toISOString()} className="flex flex-col items-center gap-1">
                    <span className="text-[11px] font-medium text-[#7A7770] dark:text-white/50">
                      {WEEKDAY_LABELS[idx]}
                    </span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-semibold tabular-nums ${
                        isToday
                          ? 'bg-[#FF453A] text-white'
                          : 'text-[#1A1A18] dark:text-white/90'
                      }`}
                    >
                      {day.getDate()}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Hourly Body Grid */}
            <div
              className="relative grid grid-cols-[56px_repeat(7,1fr)]"
              style={{ height: `${(HOUR_END - HOUR_START) * HOUR_HEIGHT}px` }}
            >
              {/* Left Hour Axis */}
              <div className="relative">
                {HOURS.slice(0, -1).map((hour, i) => (
                  <div
                    key={hour}
                    style={{ top: `${i * HOUR_HEIGHT - 7}px` }}
                    className="absolute right-2 text-[10.5px] font-medium text-[#9A968E] dark:text-white/40 tabular-nums select-none whitespace-nowrap"
                  >
                    {formatHourShort(hour + hourDelta)}
                  </div>
                ))}
              </div>

              {/* 7 Day Columns */}
              {weekDays.map((day, dayIdx) => {
                const dayEvents = WEEKLY_TEMPLATE.filter((ev) => ev.dayIndex === dayIdx);
                const isToday = isSameDay(day, istNow);
                const dayBeforeToday =
                  new Date(day.getFullYear(), day.getMonth(), day.getDate()) <
                  new Date(istNow.getFullYear(), istNow.getMonth(), istNow.getDate());

                return (
                  <div
                    key={day.toISOString()}
                    className="relative border-l border-black/6 dark:border-white/8"
                  >
                    {/* Horizontal hour lines */}
                    {HOURS.slice(0, -1).map((hour, i) => (
                      <div
                        key={hour}
                        style={{ top: `${i * HOUR_HEIGHT}px`, height: `${HOUR_HEIGHT}px` }}
                        className="border-b border-black/5 dark:border-white/6"
                      />
                    ))}

                    {/* Live IST Current Time Indicator */}
                    {showNowLine && isToday && (
                      <div
                        aria-hidden="true"
                        style={{ top: `${nowLineTopPx}px` }}
                        className="pointer-events-none absolute inset-x-0 z-20 flex items-center"
                      >
                        <span className="-ml-1.5 h-2.5 w-2.5 rounded-full bg-[#FF453A] shrink-0" />
                        <span className="h-[1.5px] flex-1 bg-[#FF453A]" />
                      </div>
                    )}

                    {/* Event Blocks */}
                    {dayEvents.map((ev) => {
                      const topPx = (ev.startHour - HOUR_START) * HOUR_HEIGHT + 1;
                      const heightPx = Math.max(24, (ev.endHour - ev.startHour) * HOUR_HEIGHT - 3);
                      const isPast =
                        dayBeforeToday || (isToday && ev.endHour <= currentHourDec);
                      const istRange = formatRange(ev.startHour, ev.endHour);
                      const timeRange = formatRange(ev.startHour + hourDelta, ev.endHour + hourDelta);

                      if (ev.kind === 'open') {
                        return (
                          <button
                            key={`${dayIdx}-${ev.startHour}-${ev.title}`}
                            type="button"
                            disabled={isPast}
                            onClick={() => handleBookSlot(day, ev)}
                            title={
                              isPast
                                ? `${ev.title} (${timeRange} ${activeTz.label} — passed)`
                                : selectedTz === 'IST'
                                  ? `Book intro chat: ${istRange} IST`
                                  : `Book intro chat: ${timeRange} ${activeTz.label} (${istRange} IST)`
                            }
                            style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                            className={`absolute left-[2px] right-[2px] z-10 overflow-hidden rounded-[6px] border-l-[3px] px-1.5 py-1 text-left transition-colors ${getKindStyles(
                              ev.kind,
                              isPast,
                            )} ${isPast ? 'cursor-default opacity-75' : ''}`}
                          >
                            <div className="flex items-center gap-1 text-[10.5px] font-semibold leading-tight">
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                  isPast ? 'bg-[#9ED5B8]' : 'bg-[#22A06B]'
                                }`}
                              />
                              <span className="truncate">{ev.title}</span>
                            </div>
                            {heightPx >= 38 && (
                              <div className="mt-0.5 text-[10px] leading-tight opacity-75 tabular-nums">
                                {timeRange}
                              </div>
                            )}
                          </button>
                        );
                      }

                      return (
                        <div
                          key={`${dayIdx}-${ev.startHour}-${ev.title}`}
                          style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                          className={`absolute left-[2px] right-[2px] z-10 overflow-hidden rounded-[6px] border-l-[3px] px-1.5 py-1 ${getKindStyles(
                            ev.kind,
                            false,
                          )}`}
                        >
                          <div className="text-[10.5px] font-semibold leading-tight truncate">
                            {ev.title}
                          </div>
                          {ev.subtitle && heightPx >= 42 && (
                            <div className="mt-0.5 text-[10px] leading-snug opacity-75 line-clamp-2">
                              {ev.subtitle}
                            </div>
                          )}
                          {!ev.subtitle && heightPx >= 40 && (
                            <div className="mt-0.5 text-[10px] leading-tight opacity-70 tabular-nums">
                              {timeRange}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
