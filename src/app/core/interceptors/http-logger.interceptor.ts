import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { tap } from 'rxjs';

export function httpLoggerInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  console.log('[HTTP request]', request.method, request.url);

  return next(request).pipe(
    tap(() => {
      console.log('[HTTP response]', request.method, request.url);
    }),
  );
}
