import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { angels } from '../../core/site.data';

@Component({
  selector: 'app-angels',
  imports: [RouterLink],
  templateUrl: './angels.component.html',
  styleUrl: './angels.component.css',
})
export class AngelsComponent {
  protected readonly lang = inject(LangService);
  protected readonly angels = angels;
}
