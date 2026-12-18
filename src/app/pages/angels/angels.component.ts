import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { EmployeeStore } from '../../core/employee.store';
import { ScheduleStore } from '../../core/schedule.store';
import { angels } from '../../core/site.data';
import { todayStr } from '../../core/time.util';

@Component({
  selector: 'app-angels',
  imports: [RouterLink],
  templateUrl: './angels.component.html',
  styleUrl: './angels.component.css',
})
export class AngelsComponent {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(ScheduleStore);
  private readonly empStore = inject(EmployeeStore);

  // Profile Angels minus any whose employee account was terminated
  protected readonly angels = computed(() =>
    angels.filter((a) => !this.empStore.isTerminated(a.id))
  );

  protected todayShift(angelId: string) {
    return this.store.shiftForDate(todayStr(), angelId);
  }
}
