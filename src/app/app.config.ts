import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { httpLoggerInterceptor } from './core/interceptors/http-logger.interceptor';
import { httpErrorInterceptor } from './core/interceptors/http-error.interceptor';
import { provideStore } from '@ngrx/store';
import { customersFeatureKey, customersReducer } from './customers/store/custoners.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { CustomersEffects } from './customers/store/customers.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor, httpLoggerInterceptor, httpErrorInterceptor]),
    ),
    provideStore({
      [customersFeatureKey]: customersReducer,
    }),
    provideEffects(CustomersEffects),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    }),
  ],
};
