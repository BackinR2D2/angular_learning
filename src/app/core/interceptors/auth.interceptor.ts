import { HttpHandlerFn, HttpRequest } from '@angular/common/http';

export function authInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  const token = 'fake-dev-token';

  const authRequest = request.clone({
    headers: request.headers.set('Authorization', `Bearer ${token}`),
  });

  return next(authRequest);
}
