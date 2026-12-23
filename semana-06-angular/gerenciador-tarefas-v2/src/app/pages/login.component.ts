import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <section class="mx-auto mt-20 max-w-lg border border-hairline bg-surface p-8">
      <p class="task-caption">ACESSO AO GERENCIADOR</p>
      <h1 class="mt-3 text-3xl font-semibold tracking-tight">Entrar</h1>
      <p class="mt-3 text-muted">Acesso local de demonstração, sem senha.</p>
      <button type="button" class="task-button task-button-primary mt-6" (click)="enter()">
        Acessar tarefas
      </button>
    </section>
  `,
})
export class LoginComponent {
  constructor(private readonly router: Router) {}

  enter(): void {
    localStorage.setItem('gt-access', 'ok');
    void this.router.navigate(['/tarefas']);
  }
}
