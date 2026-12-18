import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LangService, type Lang } from '../core/lang.service';
import { site } from '../core/site.data';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css',
})
export class ShellComponent {
  protected readonly lang = inject(LangService);
  protected readonly site = site;
  protected readonly menuOpen = signal(false);
  protected readonly year = new Date().getFullYear();

  protected readonly navItems = [
    { key: 'nav.home', route: '/' },
    { key: 'nav.about', route: '/about' },
    { key: 'nav.offer', route: '/services' },
    { key: 'nav.schedule', route: '/schedule' },
    { key: 'nav.angels', route: '/angels' },
    { key: 'nav.jobs', route: '/jobs' },
  ] as const;

  protected setLang(l: Lang): void {
    this.lang.setLang(l);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
