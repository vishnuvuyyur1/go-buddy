import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LangService, type I18nKey } from '../../core/lang.service';
import { EmployeeStore } from '../../core/employee.store';
import { ScheduleStore } from '../../core/schedule.store';
import { angels, site } from '../../core/site.data';
import { currentWeek, todayStr } from '../../core/time.util';

const dayKeys: I18nKey[] = [
  'schedule.day.mon',
  'schedule.day.tue',
  'schedule.day.wed',
  'schedule.day.thu',
  'schedule.day.fri',
  'schedule.day.sat',
  'schedule.day.sun',
];

@Component({
  selector: 'app-angel-detail',
  imports: [RouterLink],
  templateUrl: './angel-detail.component.html',
  styleUrl: './angel-detail.component.css',
})
export class AngelDetailComponent {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(ScheduleStore);
  private readonly empStore = inject(EmployeeStore);
  protected readonly site = site;

  private readonly route = inject(ActivatedRoute);

  private readonly angelId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id')))
  );

  // Profile is hidden once the linked employee account is terminated
  protected readonly angel = computed(() => {
    const id = this.angelId();
    const a = id ? angels.find((x) => x.id === id) : undefined;
    return a && !this.empStore.isTerminated(a.id) ? a : undefined;
  });

  protected aboutText(a: (typeof angels)[number]): string {
    return a.about[this.lang.lang()];
  }

  protected specs(a: (typeof angels)[number]): string[] {
    return a.specs[this.lang.lang()];
  }

  protected todayShift(a: (typeof angels)[number]) {
    return this.store.shiftForDate(todayStr(), a.id);
  }

  // this week's shifts with real dates, Monday-first
  protected weekShifts(a: (typeof angels)[number]): { day: string; date: string; shift: { start: string; end: string } | null }[] {
    return currentWeek().map((day) => ({
      day: this.lang.t(dayKeys[day.weekdayIdx]),
      date: day.str,
      shift: this.store.shiftForDate(day.str, a.id),
    }));
  }
}
