import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { addons, services, site } from '../../core/site.data';

@Component({
  selector: 'app-offer',
  imports: [RouterLink],
  templateUrl: './offer.component.html',
  styleUrl: './offer.component.css',
})
export class OfferComponent {
  protected readonly lang = inject(LangService);
  protected readonly services = services;
  protected readonly addons = addons;
  protected readonly site = site;

  protected field(s: (typeof services)[number], key: 'name' | 'desc'): string {
    return s[key][this.lang.lang()];
  }

  protected addonName(a: (typeof addons)[number]): string {
    return a[this.lang.lang()];
  }
}
