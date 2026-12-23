import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanMatchFn = () => {
  const router = inject(Router);
  return localStorage.getItem('gt-access') === 'ok' || router.createUrlTree(['/login']);
};
