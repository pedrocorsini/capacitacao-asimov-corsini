import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeaderComponent } from './shared/app-header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppHeaderComponent],
  template: `<app-header /><main class="mx-auto min-h-[calc(100vh-65px)] max-w-7xl px-6"><router-outlet /></main>`,
})
export class App {}
