import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (request, next) => {
  const withHeaders = request.clone({ setHeaders: { Accept: 'application/json' } });
  return next(withHeaders).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error(`Erro HTTP ${error.status}: ${error.message}`);
      return throwError(() => error);
    }),
  );
};
