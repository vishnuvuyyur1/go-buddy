import { Component, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { angels, site } from '../../core/site.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  protected readonly lang = inject(LangService);
  protected readonly site = site;
  protected readonly workingToday = angels.filter((a) => a.shift !== null);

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
