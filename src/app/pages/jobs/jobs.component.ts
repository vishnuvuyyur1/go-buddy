import { Component, inject } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { site } from '../../core/site.data';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.css',
})
export class JobsComponent {
  protected readonly lang = inject(LangService);
  protected readonly site = site;

  protected readonly perks = [
    'jobs.perks.d',
    'jobs.perks.d2',
    'jobs.perks.d3',
    'jobs.perks.d4',
  ] as const;

  protected readonly reqs = [
    'jobs.req.d',
    'jobs.req.d2',
    'jobs.req.d3',
    'jobs.req.d4',
  ] as const;
}
