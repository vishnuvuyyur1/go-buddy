import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService, type I18nKey } from '../../core/lang.service';
import { ScheduleStore } from '../../core/schedule.store';
import { EmployeeStore } from '../../core/employee.store';
import { site } from '../../core/site.data';
import { CLOSE, scheduleWindow, slotsBetween, todayStr } from '../../core/time.util';
import type { WindowDate } from '../../core/time.util';

interface WeekGroup {
  week: 0 | 1;
  days: {
    label: string;
    index: number;
    str: string;
    dayNum: number;
    monthNum: number;
    isToday: boolean;
    isPast: boolean;
  }[];
}

@Component({
  selector: 'app-schedule',
  imports: [RouterLink],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.css',
})
export class ScheduleComponent {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(ScheduleStore);
  protected readonly empStore = inject(EmployeeStore);
  protected readonly angels = this.empStore.staff;
  protected readonly site = site;

  protected readonly selected = signal<string>(todayStr());

  private readonly dayKeys: I18nKey[] = [
    'schedule.day.mon',
    'schedule.day.tue',
    'schedule.day.wed',
    'schedule.day.thu',
    'schedule.day.fri',
    'schedule.day.sat',
    'schedule.day.sun',
  ];

  // The 14-day horizon: current week + next week (Mon–Sun each)
  protected readonly dates: WindowDate[] = scheduleWindow();

  protected selectDate(str: string): void {
    this.selected.set(str);
  }

  protected dayName(idx: number): string {
    return this.lang.t(this.dayKeys[idx]);
  }

  // Two weekly tables (current + next week) with real dates; roll forward automatically
  protected readonly weekGroups = computed<WeekGroup[]>(() =>
    ([0, 1] as const).map((w) => ({
      week: w,
      days: this.dates
        .filter((d) => d.week === w)
        .map((d) => ({
          label: this.lang.t(this.dayKeys[d.weekdayIdx]),
          index: d.weekdayIdx,
          str: d.str,
          dayNum: d.dayNum,
          monthNum: d.monthNum,
          isToday: d.isToday,
          isPast: d.isPast,
        })),
    }))
  );

  // Angels working on the selected date, with their bookable slots
  protected readonly dayAngels = computed(() => {
    const map = this.store.daySchedule(this.selected());
    return this.angels()
      .map((angel) => {
        const shift = map[angel.id] ?? null;
        if (!shift) return null;
        const end = shift.end < CLOSE ? shift.end : CLOSE;
        return { angel, shift, slots: slotsBetween(shift.start, end) };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  });

  protected shiftFor(angelId: string, date: string) {
    return this.store.shiftForDate(date, angelId);
  }
}
