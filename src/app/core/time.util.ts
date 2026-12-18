export const OPEN = '10:00';
export const CLOSE = '23:00';
export const STEP_MIN = 30;

export function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function toHHMM(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function slotsBetween(start: string, end: string): string[] {
  const out: string[] = [];
  for (let t = toMin(start); t + STEP_MIN <= toMin(end); t += STEP_MIN) {
    out.push(toHHMM(t));
  }
  return out;
}

export function dateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function todayStr(): string {
  return dateStr(new Date());
}

// Monday-first index (0=Mon..6=Sun) for a YYYY-MM-DD string
export function dayIndex(dateStrValue: string): number {
  const [y, m, d] = dateStrValue.split('-').map(Number);
  const jsDay = new Date(y, m - 1, d).getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

export interface WeekDate {
  str: string;
  weekdayIdx: number; // Monday-first, matches schedule.json keys
  dayNum: number;
  monthNum: number;
}

// The current calendar week, Monday-first, with real dates.
export function currentWeek(): WeekDate[] {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((now.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const str = dateStr(d);
    return {
      str,
      weekdayIdx: i,
      dayNum: d.getDate(),
      monthNum: d.getMonth() + 1,
    };
  });
}

export interface WindowDate extends WeekDate {
  week: 0 | 1; // 0 = current week, 1 = next week
  isToday: boolean;
  isPast: boolean;
}

// The editable/viewable horizon: current week + next week (Mon–Sun each, 14 days).
export function scheduleWindow(): WindowDate[] {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((now.getDay() + 6) % 7));
  const today = todayStr();
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const str = dateStr(d);
    return {
      str,
      weekdayIdx: i % 7,
      dayNum: d.getDate(),
      monthNum: d.getMonth() + 1,
      week: i < 7 ? 0 : 1,
      isToday: str === today,
      isPast: str < today,
    };
  });
}
