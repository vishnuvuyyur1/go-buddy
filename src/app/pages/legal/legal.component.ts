import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { LangService, type I18nKey } from '../../core/lang.service';

@Component({
  selector: 'app-legal',
  imports: [RouterLink],
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.css',
})
export class LegalComponent {
  protected readonly lang = inject(LangService);

  private readonly route = inject(ActivatedRoute);

  // 'polityka-prywatnosci' -> privacy, 'regulamin' -> terms
  protected readonly doc = toSignal(
    this.route.paramMap.pipe(
      map((p) => (p.get('doc') === 'regulamin' ? 'terms' : 'privacy') as 'privacy' | 'terms')
    )
  );

  protected titleKey(): I18nKey {
    return `legal.${this.doc()}.title` as I18nKey;
  }

  protected paragraphs(): string[] {
    const d = this.doc();
    return [this.lang.t(`legal.${d}.p1` as I18nKey), this.lang.t(`legal.${d}.p2` as I18nKey)];
  }
}
