import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { OfferComponent } from './pages/offer/offer.component';
import { ScheduleComponent } from './pages/schedule/schedule.component';
import { AngelsComponent } from './pages/angels/angels.component';
import { AngelDetailComponent } from './pages/angel-detail/angel-detail.component';
import { JobsComponent } from './pages/jobs/jobs.component';
import { LegalComponent } from './pages/legal/legal.component';
import { BookingComponent } from './pages/booking/booking.component';
import { EmployeeComponent } from './pages/employee/employee.component';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'services', component: OfferComponent },
      { path: 'schedule', component: ScheduleComponent },
      { path: 'angels', component: AngelsComponent },
      { path: 'angels/:id', component: AngelDetailComponent },
      { path: 'jobs', component: JobsComponent },
      { path: 'booking', component: BookingComponent },
      { path: 'employee', component: EmployeeComponent },
      { path: 'admin', component: AdminComponent },
      { path: 'documents/:doc', component: LegalComponent },

      // Legacy Polish routes → English
      { path: 'o-nas', redirectTo: 'about' },
      { path: 'oferta', redirectTo: 'services' },
      { path: 'grafik', redirectTo: 'schedule' },
      { path: 'aniolki', redirectTo: 'angels' },
      { path: 'aniolki/:id', redirectTo: 'angels/:id' },
      { path: 'praca', redirectTo: 'jobs' },
      { path: 'rezerwacja', redirectTo: 'booking' },
      { path: 'pracownik', redirectTo: 'employee' },
      { path: 'dokumenty/:doc', redirectTo: 'documents/:doc' },

      { path: '**', redirectTo: '' },
    ],
  },
];
