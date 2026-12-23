import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="sticky top-0 z-10 border-b border-hairline bg-bg/90 text-ink backdrop-blur-md">
      <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a routerLink="/tarefas" class="font-mono text-sm tracking-widest"
          >Gerenciador de Tarefas</a
        >
        <div class="ml-auto flex items-center gap-4">
          <a
            routerLink="/tarefas"
            class="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
            >Quadro</a
          >
          <a
            routerLink="/prazos"
            class="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
            >Prazos</a
          >
        </div>
        <button
          type="button"
          class="theme-toggle inline-grid h-11 w-11 cursor-pointer place-items-center text-ink transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          (click)="theme.toggle()"
          aria-label="Alternar tema"
          [attr.aria-pressed]="!theme.isDark()"
        >
          <svg
            class="theme-moon col-start-1 row-start-1"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />
          </svg>
          <svg
            class="theme-sun col-start-1 row-start-1"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
            />
          </svg>
        </button>
      </nav>
    </header>
  `,
})
export class AppHeaderComponent {
  readonly theme = inject(ThemeService);
}
