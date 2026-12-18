import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { ScheduleStore, type Shift } from '../../core/schedule.store';
import { EmployeeStore } from '../../core/employee.store';
import { site, type Angel } from '../../core/site.data';
import { todayStr } from '../../core/time.util';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(ScheduleStore);
  protected readonly empStore = inject(EmployeeStore);
  protected readonly site = site;

  protected readonly workingToday = computed(() => {
    const today = todayStr();
    return this.empStore.staff()
      .map((angel) => ({ angel, shift: this.store.shiftForDate(today, angel.id) }))
      .filter((x): x is { angel: Angel; shift: Shift } => x.shift !== null);
  });

  protected readonly mapEmbed: SafeResourceUrl;

  constructor() {
    const sanitizer = inject(DomSanitizer);
    this.mapEmbed = sanitizer.bypassSecurityTrustResourceUrl(
      'https://maps.google.com/maps?q=' + encodeURIComponent('Warszawa, Polska') + '&output=embed'
    );
  }

  protected readonly features = [
    { t: 'home.features.discretion.t', d: 'home.features.discretion.d' },
    { t: 'home.features.rooms.t', d: 'home.features.rooms.d' },
    { t: 'home.features.staff.t', d: 'home.features.staff.d' },
    { t: 'home.features.hours.t', d: 'home.features.hours.d' },
  ] as const;
}
