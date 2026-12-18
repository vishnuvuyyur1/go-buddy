import { Component, inject } from '@angular/core';
import { LangService } from '../../core/lang.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly lang = inject(LangService);

  protected readonly values = [
    'about.values.d',
    'about.values.c',
    'about.values.h',
    'about.values.a',
  ] as const;
}
