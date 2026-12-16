import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-header', standalone: true, imports: [RouterLink], template: `
  <header class="sticky top-0 z-10 border-b border-hairline bg-bg/90 text-ink backdrop-blur-md"><nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
    <a routerLink="/tarefas" class="font-mono text-sm tracking-widest">Gerenciador de Tarefas</a>
  </nav></header>
` })
export class AppHeaderComponent {}
