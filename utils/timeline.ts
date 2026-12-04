import type { TimelineDates } from '@/data/profile_template';

const DAY = 24 * 60 * 60 * 1000;
export const PIXELS_PER_DAY = 1.6;
export const MIN_ENTRY_HEIGHT = 120;

export type TimelineRange = {
  start: number;
  end: number;
};

function parseDate(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`Invalid timeline date: ${value}. Expected YYYY-MM-DD.`);
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(`Invalid timeline date: ${value}.`);
  }
  return date.getTime();
}

export function getTimelineRange(dates: TimelineDates | undefined, period: string | undefined): TimelineRange | undefined {
  if (dates) {
    const start = parseDate(dates.start);
    const end = dates.end === undefined ? start : parseDate(dates.end);
    if (end < start) {
      throw new Error(`Timeline end date ${dates.end} precedes start date ${dates.start}.`);
    }
    return { start, end };
  }
  if (!period) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(period)) {
    const date = parseDate(period);
    return { start: date, end: date };
  }
  const year = period.match(/^\d{4}$/);
  const season = period.match(/^(Hiver|Winter|Printemps|Spring|Été|Summer|Automne|Fall) (\d{4})$/i);
  const months: Record<string, string> = {
    hiver: '02', winter: '02', printemps: '04', spring: '04',
    été: '07', summer: '07', automne: '10', fall: '10',
  };
  let date: number;
  if (year) {
    date = parseDate(`${year[0]}-07-01`);
  } else if (season) {
    date = parseDate(`${season[2]}-${months[season[1].toLowerCase()]}-01`);
  } else {
    return undefined;
  }
  return { start: date, end: date };
}

export function getTimelinePosition(range: TimelineRange, endBoundary: number) {
  const top = ((endBoundary - range.end) / DAY - 1) * PIXELS_PER_DAY;
  const height = Math.max(((range.end - range.start) / DAY + 1) * PIXELS_PER_DAY, MIN_ENTRY_HEIGHT);
  return { top, height };
}

export function getYearBoundary(year: number): number {
  return parseDate(`${String(year).padStart(4, '0')}-01-01`);
}

export function getDistanceInPixels(start: number, end: number): number {
  return ((end - start) / DAY) * PIXELS_PER_DAY;
}
