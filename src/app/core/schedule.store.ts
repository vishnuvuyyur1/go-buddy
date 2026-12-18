import { Injectable, signal } from '@angular/core';
import scheduleJson from '../../data/schedule.json';

export interface Shift {
  start: string;
  end: string;
}

/** angelId -> shift | null for one date */
export type DaySchedule = Record<string, Shift | null>;

/** 'YYYY-MM-DD' -> DaySchedule */
export type ScheduleData = Record<string, DaySchedule>;

const STORAGE_KEY = 'vr_schedule_by_date';

/**
 * Shared schedule store, keyed by actual date.
 *
 * Seeded from src/data/schedule.json (the file-based source of truth —
 * only dates present in the file have schedules), then overlaid with any
 * employee edits persisted in localStorage. Dates without an entry show
 * no availability. The client pages read from this store, so employee
 * changes are reflected immediately — on this device, until a real
 * backend replaces localStorage.
 */
@Injectable({ providedIn: 'root' })
export class ScheduleStore {
  readonly byDate = signal<ScheduleData>(this.load());

  private load(): ScheduleData {
    const base: ScheduleData = structuredClone(scheduleJson as ScheduleData);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return base;
      const parsed = JSON.parse(saved) as ScheduleData;
      for (const [date, map] of Object.entries(parsed)) {
        if (map && typeof map === 'object') {
          base[date] = { ...(base[date] ?? {}), ...(map as DaySchedule) };
        }
      }
    } catch {
      // corrupted storage — fall back to file defaults
    }
    return base;
  }

  /** Shift for one angel on one date ('YYYY-MM-DD'), null = off / no schedule */
  shiftForDate(date: string, angelId: string): Shift | null {
    return this.byDate()[date]?.[angelId] ?? null;
  }

  /** All angel shifts for a date (empty object when no schedule exists) */
  daySchedule(date: string): DaySchedule {
    return this.byDate()[date] ?? {};
  }

  /**
   * Save one employee's week. `week` maps 'YYYY-MM-DD' -> shift | null
   * for the 7 dates being edited.
   */
  setWeekFor(angelId: string, week: Record<string, Shift | null>): void {
    const next: ScheduleData = structuredClone(this.byDate());
    for (const [date, shift] of Object.entries(week)) {
      next[date] = { ...(next[date] ?? {}), [angelId]: shift };
    }
    this.byDate.set(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  /** Remove an employee's shifts from every date (used when admin deletes an account) */
  removeAngel(angelId: string): void {
    const next: ScheduleData = {};
    for (const [date, map] of Object.entries(this.byDate())) {
      if (map && angelId in map) {
        const copy = { ...map };
        delete copy[angelId];
        next[date] = copy;
      } else {
        next[date] = map;
      }
    }
    this.byDate.set(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  resetToDefaults(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.byDate.set(structuredClone(scheduleJson as ScheduleData));
  }
}
