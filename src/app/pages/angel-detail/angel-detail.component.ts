import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LangService, type I18nKey } from '../../core/lang.service';
import { angels, site, weeklySchedule } from '../../core/site.data';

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
  protected readonly site = site;

  private readonly route = inject(ActivatedRoute);

  protected readonly angel = toSignal(
    this.route.paramMap.pipe(
      map((p) => angels.find((a) => a.id === p.get('id')))
    )
  );

  protected aboutText(a: (typeof angels)[number]): string {
    return a.about[this.lang.lang()];
  }

  protected specs(a: (typeof angels)[number]): string[] {
    return a.specs[this.lang.lang()];
  }

  // this week's shifts, Monday-first
  protected weekShifts(a: (typeof angels)[number]): { day: string; shift: { start: string; end: string } | null }[] {
    return dayKeys.map((key, i) => ({
      day: this.lang.t(key),
      shift: weeklySchedule[i]?.[a.id] ?? null,
    }));
  }
}
