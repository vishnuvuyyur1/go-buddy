import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService, type I18nKey } from '../../core/lang.service';
import { angels, site, weeklySchedule } from '../../core/site.data';

@Component({
  selector: 'app-schedule',
  imports: [RouterLink],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.css',
})
export class ScheduleComponent {
  protected readonly lang = inject(LangService);
  protected readonly angels = angels;
  protected readonly site = site;
  protected readonly schedule = weeklySchedule;

  // Monday-first day names; index 0 = Monday
  private readonly dayKeys: I18nKey[] = [
    'schedule.day.mon',
    'schedule.day.tue',
    'schedule.day.wed',
    'schedule.day.thu',
    'schedule.day.fri',
    'schedule.day.sat',
    'schedule.day.sun',
  ];

  protected days(): { label: string; index: number; isToday: boolean }[] {
    const jsDay = new Date().getDay(); // 0=Sun
    const todayIndex = jsDay === 0 ? 6 : jsDay - 1;
    return this.dayKeys.map((key, i) => ({
      label: this.lang.t(key),
      index: i,
      isToday: i === todayIndex,
    }));
  }

  protected shiftFor(angelId: string, dayIndex: number) {
    return this.schedule[dayIndex]?.[angelId] ?? null;
  }
}
