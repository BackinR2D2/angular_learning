import { HttpErrorResponse, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export function httpErrorInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 0) {
        console.error('[HTTP network error]', request.url);
      }

      if (error.status === 401) {
        console.error('[HTTP unauthorized]', request.url);
      }

      if (error.status === 404) {
        console.error('[HTTP not found]', request.url);
      }

      if (error.status >= 500) {
        console.error('[HTTP server error]', request.url);
      }

      return throwError(() => error);
    }),
  );
}
