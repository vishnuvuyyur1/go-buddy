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

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'o-nas', component: AboutComponent },
      { path: 'oferta', component: OfferComponent },
      { path: 'grafik', component: ScheduleComponent },
      { path: 'aniolki', component: AngelsComponent },
      { path: 'aniolki/:id', component: AngelDetailComponent },
      { path: 'praca', component: JobsComponent },
      { path: 'dokumenty/:doc', component: LegalComponent },
      { path: '**', redirectTo: '' },
    ],
  },
];
