import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'theme';
  readonly isDark = signal(this.loadTheme());

  init(): void {
    this.apply(this.isDark());
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    localStorage.setItem(this.storageKey, next ? 'dark' : 'light');
    this.apply(next);
  }

  private loadTheme(): boolean {
    const saved = localStorage.getItem(this.storageKey);
    if (saved === 'dark' || saved === 'light') return saved === 'dark';
    return !window.matchMedia('(prefers-color-scheme: light)').matches;
  }

  private apply(dark: boolean): void {
    document.documentElement.dataset['theme'] = dark ? 'dark' : 'light';
  }
}
