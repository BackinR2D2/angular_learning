# Angular Practical Manual

Manual practic pentru a intelege, reproduce si extinde proiectul `team-workboard`.

Scopul acestui document este sa ai o referinta clara pentru taskuri reale de Angular:

- cum creezi feature-uri;
- cum legi componente prin routing;
- cum folosesti template-uri;
- cum lucrezi cu formulare;
- cum faci HTTP;
- cand folosesti signals, observables sau NgRx;
- cum structurezi codul ca intr-un proiect real;
- cum ceri ajutor eficient de la Claude AI / AI tools.

Proiectul tau are doua tipuri de feature-uri:

1. `customers` - feature mai complex, cu NgRx, effects, entity, guards, resolvers.
2. `tickets` - feature simplu, fara NgRx, cu service + signals + reactive form.

Ambele sunt utile. La munca vei intalni ambele situatii.

---

## 1. Harta Mentala Angular

Angular este un framework pentru aplicatii frontend structurate.

O aplicatie Angular este formata in principal din:

```txt
Routes
  duc userul catre pagini

Components
  afiseaza UI si gestioneaza interactiuni

Templates
  HTML cu sintaxa Angular: @if, @for, {{ }}, [input], (event)

Services
  tin logica reutilizabila: HTTP, business logic, shared state

Forms
  gestioneaza input-uri, validari, submit

RxJS / Signals
  gestioneaza date reactive

NgRx
  gestioneaza state global pentru feature-uri mai complexe
```

Regula practica:

```txt
Componenta = UI + interactiuni
Service = date / HTTP / logica reutilizabila
Route = navigare
Form = input si validare
NgRx = state global complex
```

---

## 2. Comenzi Esentiale

### Creeaza aplicatie Angular

```bash
npx @angular/cli new team-workboard
```

Sau daca ai Angular CLI instalat global:

```bash
ng new team-workboard
```

### Porneste aplicatia

```bash
npm start
```

De obicei ruleaza pe:

```txt
http://localhost:4200
```

### Porneste fake API cu json-server

In proiect ai script:

```bash
npm run api
```

Ruleaza API-ul pe:

```txt
http://localhost:3000
```

### Verificare TypeScript

```bash
npx tsc --noEmit -p tsconfig.app.json
```

Verifica tipurile TypeScript.

### Verificare Angular templates

```bash
npx ngc -p tsconfig.app.json
```

Verifica template-uri Angular, binding-uri, imports, pipes, form directives etc.

### Build

```bash
npx ng build
```

In proiectul tau build-ul a iesit uneori cu exit `134` fara eroare Angular clara. Pentru validarea codului, `tsc` si `ngc` au fost cele mai utile.

---

## 3. Structura Recomandata Pe Feature

Pentru un feature simplu:

```txt
src/app/tickets/
  models/
    ticket.model.ts
  services/
    ticket.service.ts
  pages/
    tickets-page/
    new-ticket-page/
  pipes/
    ticket-priority-label.pipe.ts
  tickets.routes.ts
```

Pentru un feature complex cu NgRx:

```txt
src/app/customers/
  components/
    customer-card/
    customer-form/
  pages/
    customers-page/
    customer-create-page/
    customer-edit-page/
    customer-details-page/
  models/
    customer.model.ts
  services/
    customer.service.ts
  store/
    customers.actions.ts
    customers.reducer.ts
    customers.selectors.ts
    customers.effects.ts
  guards/
    customer-exists.guard.ts
  resolvers/
    customer.resolver.ts
  customers.routes.ts
```

Regula practica:

```txt
components/ = componente reutilizabile
pages/ = componente folosite direct in routing
services/ = HTTP si logica reutilizabila
models/ = tipuri TypeScript
store/ = NgRx
guards/ = reguli de acces la rute
resolvers/ = incarcari de date inainte de ruta
```

---

## 4. Componenta Angular

O componenta Angular are:

```ts
@Component({
  selector: 'app-example',
  imports: [],
  templateUrl: './example.component.html',
  styleUrl: './example.component.scss',
})
export class ExampleComponent {}
```

### Ce inseamna fiecare camp

```ts
selector: 'app-example'
```

Numele folosit in HTML:

```html
<app-example />
```

```ts
imports: []
```

Lista de dependinte folosite in template:

- componente;
- pipes;
- directive;
- module Angular precum `ReactiveFormsModule`;
- `RouterLink`;
- `AsyncPipe`.

Exemplu:

```ts
@Component({
  imports: [RouterLink, AsyncPipe],
})
```

In Angular modern standalone, fiecare componenta isi declara importurile.

### Angular 15 / stil mai vechi

In Angular 15 cu module, componentele nu aveau mereu `imports` direct in componenta. Le declarai in `NgModule`:

```ts
@NgModule({
  declarations: [ExampleComponent],
  imports: [CommonModule, RouterModule],
})
export class ExampleModule {}
```

Conceptul este acelasi: Angular trebuie sa stie ce poate folosi template-ul.

---

## 5. Template Syntax

### Interpolation

Afiseaza valori:

```html
<h1>{{ customer.name }}</h1>
```

### Property binding

Trimite valoare catre proprietate:

```html
<input [value]="searchTerm()" />
```

```html
<button [disabled]="saving()">Save</button>
```

### Event binding

Asculta un eveniment:

```html
<button (click)="loadTickets()">Reload</button>
```

```html
<input (input)="setSearchTerm($any($event.target).value)" />
```

### Two-way binding

Cu template-driven forms:

```html
<input [(ngModel)]="name" />
```

In proiectul tau am folosit mai mult Reactive Forms, deci ai vazut:

```html
<input formControlName="title" />
```

### Conditional rendering modern

```html
@if (loading()) {
  <p>Loading...</p>
} @else {
  <p>Loaded</p>
}
```

### Conditional rendering Angular 15

```html
<p *ngIf="loading">Loading...</p>
```

### Loop modern

```html
@for (ticket of tickets(); track ticket.id) {
  <article>{{ ticket.title }}</article>
} @empty {
  <p>No tickets yet.</p>
}
```

### Loop Angular 15

```html
<article *ngFor="let ticket of tickets; trackBy: trackByTicketId">
  {{ ticket.title }}
</article>
```

---

## 6. Routing

Routing inseamna maparea URL-urilor catre componente.

Exemplu:

```ts
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'customers',
    pathMatch: 'full',
  },
  {
    path: 'customers',
    loadChildren: () =>
      import('./customers/customers.routes').then((m) => m.CUSTOMERS_ROUTES),
  },
  {
    path: 'tickets',
    loadChildren: () =>
      import('./tickets/tickets.routes').then((m) => m.TICKETS_ROUTES),
  },
];
```

### `path`

URL-ul.

```ts
path: 'tickets'
```

inseamna:

```txt
/tickets
```

### `redirectTo`

Redirectioneaza:

```ts
{
  path: '',
  redirectTo: 'customers',
  pathMatch: 'full',
}
```

Cand intri pe `/`, mergi automat la `/customers`.

### `loadChildren`

Lazy loading:

```ts
loadChildren: () =>
  import('./tickets/tickets.routes').then((m) => m.TICKETS_ROUTES)
```

Angular incarca rutele pentru `tickets` doar cand userul intra pe `/tickets`.

### Feature routes

In `tickets.routes.ts`:

```ts
export const TICKETS_ROUTES: Routes = [
  {
    path: '',
    component: TicketsPage,
  },
  {
    path: 'new',
    component: NewTicketPage,
  },
];
```

Pentru ca in `app.routes.ts` exista:

```ts
path: 'tickets'
```

aceste rute devin:

```txt
/tickets
/tickets/new
```

### RouterLink

In template:

```html
<a routerLink="/tickets">Tickets</a>
```

Pentru ruta dinamica:

```html
<a [routerLink]="['/customers', customer.id, 'edit']">
  Edit customer
</a>
```

Daca `customer.id` este `3`, linkul devine:

```txt
/customers/3/edit
```

### RouterOutlet

In `app.component.html`:

```html
<router-outlet />
```

Acolo Angular afiseaza componenta rutei active.

### RouterLinkActive

```html
<a routerLink="/tickets" routerLinkActive="active">Tickets</a>
```

Adauga clasa CSS `active` cand ruta este activa.

---

## 7. Lazy Loading

Lazy loading inseamna sa nu incarci tot codul aplicatiei de la inceput.

Fara lazy loading:

```ts
import { TicketsPage } from './tickets/pages/tickets-page/tickets-page.component';

{
  path: 'tickets',
  component: TicketsPage,
}
```

Cu lazy loading:

```ts
{
  path: 'tickets',
  loadChildren: () =>
    import('./tickets/tickets.routes').then((m) => m.TICKETS_ROUTES),
}
```

Beneficii:

- aplicatia initiala se incarca mai repede;
- fiecare feature isi tine propriile rute;
- `app.routes.ts` ramane curat;
- structura seamana mai mult cu proiectele reale.

### Atentie importanta

Nu pastra doua rute pentru acelasi path:

```ts
{
  path: 'customers',
  component: CustomersPage,
},
{
  path: 'customers',
  loadChildren: ...
}
```

Asta poate face ca Angular sa intre pe ruta gresita. In proiectul tau asta a dus la eroare in NgRx, pentru ca pagina pornea fara feature store.

---

## 8. Services Si Dependency Injection

Un service este o clasa reutilizabila.

Exemplu:

```ts
@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tickets`;

  getTickets() {
    return this.http.get<Ticket[]>(this.apiUrl);
  }
}
```

### `providedIn: 'root'`

Inseamna ca Angular creeaza o singura instanta globala a service-ului.

### `inject(...)`

Varianta moderna pentru dependency injection:

```ts
private ticketService = inject(TicketService);
```

### Angular 15 / constructor injection

In proiecte mai vechi vezi des:

```ts
constructor(private ticketService: TicketService) {}
```

Ambele fac acelasi lucru: cer o dependinta de la Angular.

---

## 9. HTTP Cu HttpClient

Pentru HTTP, folosesti `HttpClient`.

```ts
private http = inject(HttpClient);
```

### GET

```ts
getTickets() {
  return this.http.get<Ticket[]>(this.apiUrl);
}
```

Returneaza:

```ts
Observable<Ticket[]>
```

### POST

```ts
createTicket(payload: CreateTicketPayload) {
  return this.http.post<Ticket>(this.apiUrl, payload);
}
```

### PATCH

```ts
updateCustomer(id: string, payload: UpdateCustomerPayload) {
  return this.http.patch<Customer>(`${this.apiUrl}/${id}`, payload);
}
```

### DELETE

```ts
deleteCustomer(id: string) {
  return this.http.delete<Customer>(`${this.apiUrl}/${id}`);
}
```

### Unde se face subscribe?

Pentru feature simplu:

```ts
this.ticketService.getTickets().subscribe({
  next: (tickets) => this.tickets.set(tickets),
  error: () => this.error.set('Could not load tickets.'),
});
```

Pentru NgRx:

```txt
Componenta dispatch action
Effect face HTTP request
Reducer salveaza rezultatul
Selectorul trimite datele catre componenta
```

---

## 10. Environment Files

Nu vrei URL-uri hardcodate in service-uri:

```ts
private apiUrl = 'http://localhost:3000/tickets';
```

Mai bine:

```ts
private apiUrl = `${environment.apiUrl}/tickets`;
```

In `environment.development.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
};
```

In `environment.ts`:

```ts
export const environment = {
  production: true,
  apiUrl: 'https://api.example.com',
};
```

In proiectul tau momentan ambele pointeaza la `localhost`, dar structura e pregatita.

### De ce conteaza?

La munca poti avea:

```txt
local       -> http://localhost:3000
development -> https://dev-api.company.com
staging     -> https://staging-api.company.com
production  -> https://api.company.com
```

Nu schimbi codul service-urilor. Schimbi doar environment config.

---

## 11. Signals

Signals sunt o metoda moderna Angular pentru state local reactiv.

Exemplu:

```ts
tickets = signal<Ticket[]>([]);
loading = signal(false);
error = signal<string | null>(null);
```

Citire:

```ts
this.tickets()
```

Setare:

```ts
this.tickets.set(newTickets);
```

Update pe baza valorii existente:

```ts
this.tickets.update((tickets) => [...tickets, newTicket]);
```

### Computed

Valoare derivata:

```ts
openTicketsCount = computed(
  () => this.tickets().filter((ticket) => ticket.status === 'open').length,
);
```

Cand `tickets` se schimba, `openTicketsCount` se recalculeaza automat.

### Cand folosesti signals?

Foloseste signals pentru:

- state local in componenta;
- loading/error local;
- filtre simple;
- valori derivate;
- UI state.

Exemple:

```ts
loading = signal(false);
selectedTab = signal<'list' | 'grid'>('list');
searchTerm = signal('');
```

### Cand nu folosesti doar signals?

Pentru:

- HTTP stream-uri complexe;
- cancelare request-uri;
- WebSocket;
- route data observables;
- NgRx selectors;
- fluxuri RxJS existente.

---

## 12. Observables Si AsyncPipe

Un `Observable` este un stream de valori in timp.

Exemple:

```ts
this.http.get<Ticket[]>(url)
```

```ts
this.route.data
```

```ts
this.route.paramMap
```

### AsyncPipe

In componenta:

```ts
customer$ = this.route.data.pipe(map((data) => data['customer']));
```

In template:

```html
@if (customer$ | async; as customer) {
  <h1>{{ customer.name }}</h1>
}
```

`AsyncPipe`:

- face subscribe automat;
- actualizeaza template-ul;
- face unsubscribe automat.

### Subscribe manual

Folosesti `subscribe()` manual cand ai side effects:

```ts
this.ticketService.createTicket(payload).subscribe({
  next: () => this.router.navigate(['/tickets']),
});
```

Sau cand vrei sa setezi signals:

```ts
this.ticketService.getTickets().subscribe({
  next: (tickets) => this.tickets.set(tickets),
});
```

### Regula practica

```txt
Date afisate in template -> AsyncPipe
Actiuni / navigare / setare signal -> subscribe manual
```

---

## 13. takeUntilDestroyed

Daca faci subscribe manual la un stream care ramane activ, trebuie sa cureti subscription-ul.

Modern Angular:

```ts
private destroyRef = inject(DestroyRef);

this.route.paramMap
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe((params) => {
    this.id.set(params.get('id') ?? '');
  });
```

### Cand e necesar?

Pentru stream-uri continue:

- `route.paramMap`;
- `form.valueChanges`;
- `interval`;
- WebSocket;
- event streams.

### Cand nu e obligatoriu?

Pentru HTTP simplu:

```ts
this.http.get(...).subscribe(...)
```

HTTP emite o valoare si se inchide singur.

Totusi, in componente complexe, multi developeri folosesc `takeUntilDestroyed` si la HTTP pentru consistenta.

### Angular 15 / stil vechi

```ts
private destroy$ = new Subject<void>();

ngOnInit() {
  this.route.paramMap
    .pipe(takeUntil(this.destroy$))
    .subscribe(...);
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

---

## 14. Reactive Forms

Reactive Forms inseamna ca formularul este definit in TypeScript.

Exemplu din `NewTicketPage`:

```ts
ticketForm = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(3)]],
  customerName: ['', [Validators.required]],
  priority: ['medium' as TicketPriority, [Validators.required]],
  description: ['', [Validators.required, Validators.minLength(10)]],
});
```

In template:

```html
<form [formGroup]="ticketForm" (ngSubmit)="onSubmit()">
  <input formControlName="title" />
</form>
```

### FormBuilder

```ts
private fb = inject(FormBuilder).nonNullable;
```

`nonNullable` ajuta TypeScript sa nu puna `null` peste tot in tipurile formularului.

### Validatori built-in

```ts
Validators.required
Validators.minLength(3)
Validators.email
```

### Validator custom

```ts
const noWhitespaceValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '');

  return value.trim().length > 0 ? null : { whitespace: true };
};
```

Folosit asa:

```ts
title: ['', [Validators.required, Validators.minLength(3), noWhitespaceValidator]]
```

### markAllAsTouched

```ts
if (this.ticketForm.invalid) {
  this.ticketForm.markAllAsTouched();
  return;
}
```

Forteaza afisarea erorilor cand userul incearca sa trimita formularul invalid.

### patchValue

```ts
this.ticketForm.patchValue({
  title: 'Login issue',
  priority: 'high',
});
```

Modifica doar campurile date.

### reset

```ts
this.ticketForm.reset({
  title: '',
  customerName: '',
  priority: 'medium',
  description: '',
});
```

Reseteaza formularul.

### disable / enable

```ts
this.ticketForm.disable();

// dupa request
this.ticketForm.enable();
```

Util cand se salveaza datele si nu vrei submit dublu.

---

## 15. Pipes

Un pipe transforma o valoare pentru afisare.

Exemplu:

```ts
@Pipe({
  name: 'ticketPriorityLabel',
})
export class TicketPriorityLabelPipe implements PipeTransform {
  transform(priority: TicketPriority): string {
    const labels: Record<TicketPriority, string> = {
      low: 'Low priority',
      medium: 'Medium priority',
      high: 'High priority',
    };

    return labels[priority];
  }
}
```

In template:

```html
{{ ticket.priority | ticketPriorityLabel }}
```

### Cand folosesti pipe?

Foloseste pipe pentru:

- formatare text;
- formatare status;
- label-uri;
- date;
- valori monetare;
- transformari simple de display.

Nu folosi pipe pentru:

- request-uri HTTP;
- business logic complex;
- modificarea state-ului.

---

## 16. Input Si Output

### Input

Parintele trimite date copilului.

Modern:

```ts
customer = input<Customer>();
```

Template parinte:

```html
<app-customer-card [customer]="customer" />
```

Angular 15:

```ts
@Input() customer!: Customer;
```

### Output

Copilul trimite eveniment catre parinte.

Modern:

```ts
statusChanged = output<{ id: string; status: CustomerStatus }>();

this.statusChanged.emit({ id, status });
```

Template parinte:

```html
<app-customer-card
  [customer]="customer"
  (statusChanged)="updateCustomerStatus($event)"
/>
```

Angular 15:

```ts
@Output() statusChanged = new EventEmitter<{ id: string; status: CustomerStatus }>();
```

### Regula practica

```txt
@Input / input() = parinte -> copil
@Output / output() = copil -> parinte
```

---

## 17. Guards

Guard-ul decide daca ai voie sa intri pe o ruta.

Exemplu:

```ts
export const customerExistsGuard: CanActivateFn = (route) => {
  const customerService = inject(CustomerService);
  const router = inject(Router);

  const id = route.paramMap.get('id');

  if (!id) {
    return router.createUrlTree(['/customers']);
  }

  return customerService.getCustomerById(id).pipe(
    map(() => true),
    catchError(() => of(router.createUrlTree(['/customers']))),
  );
};
```

In routing:

```ts
{
  path: ':id',
  canActivate: [customerExistsGuard],
  component: CustomerDetailsPage,
}
```

### Ce poate returna un guard?

```ts
true
```

Permite navigarea.

```ts
false
```

Blocheaza navigarea.

```ts
router.createUrlTree(['/customers'])
```

Redirectioneaza.

```ts
Observable<boolean | UrlTree>
```

Permite logica asincrona, cum ar fi HTTP.

### Angular 15 / class-based

```ts
@Injectable({ providedIn: 'root' })
export class CustomerExistsGuard implements CanActivate {
  constructor(
    private customerService: CustomerService,
    private router: Router,
  ) {}

  canActivate(route: ActivatedRouteSnapshot) {
    const id = route.paramMap.get('id');
    // ...
  }
}
```

---

## 18. Resolvers

Resolverul incarca date inainte ca ruta sa afiseze componenta.

Exemplu:

```ts
export const customerResolver: ResolveFn<Customer> = (route) => {
  const customerService = inject(CustomerService);
  const id = route.paramMap.get('id') ?? '';

  return customerService.getCustomerById(id);
};
```

In routing:

```ts
{
  path: ':id',
  canActivate: [customerExistsGuard],
  resolve: {
    customer: customerResolver,
  },
  component: CustomerDetailsPage,
}
```

In componenta:

```ts
customer$ = this.route.data.pipe(map((data) => data['customer']));
```

In template:

```html
@if (customer$ | async; as customer) {
  <h1>{{ customer.name }}</h1>
}
```

### Guard vs Resolver

```txt
Guard    = am voie sa intru?
Resolver = ce date incarc inainte sa intru?
```

### Observatie practica

Uneori guard + resolver fac doua request-uri:

1. guard verifica daca entitatea exista;
2. resolver incarca entitatea.

In proiecte reale poti combina logica:

- resolverul face request;
- daca nu exista, redirect;
- componenta primeste datele.

Dar pentru invatare, separarea guard/resolver este foarte clara.

---

## 19. RxJS Pe Inteles Practic

RxJS este biblioteca folosita de Angular pentru stream-uri asincrone.

Un stream este o sursa care poate emite valori in timp:

- request HTTP;
- input search;
- route params;
- form valueChanges;
- clicks;
- timers.

### pipe

```ts
this.route.data.pipe(
  map((data) => data['customer']),
)
```

`pipe` aplica operatori pe un Observable.

### map

Transforma valoarea.

```ts
map((data) => data['customer'])
```

Din:

```ts
{ customer: {...} }
```

in:

```ts
customer
```

### catchError

Prinde eroarea si returneaza un fallback.

```ts
catchError(() => of([]))
```

### finalize

Ruleaza la final, indiferent de success sau error.

```ts
this.ticketService
  .getTickets()
  .pipe(finalize(() => this.loading.set(false)))
  .subscribe(...);
```

Perfect pentru `loading = false`.

### switchMap

Pastreaza doar ultimul request.

Foarte bun pentru:

- search;
- autocomplete;
- route params;
- cand request-ul vechi nu mai conteaza.

Exemplu:

```ts
this.route.paramMap.pipe(
  map((params) => params.get('id') ?? ''),
  switchMap((id) => this.customerService.getCustomerById(id)),
)
```

Daca id-ul se schimba rapid, request-ul vechi este anulat.

### mergeMap

Ruleaza request-uri in paralel.

Bun pentru:

- update-uri independente;
- delete-uri independente;
- actiuni care nu trebuie neaparat pastrate in ordine.

In effects:

```ts
mergeMap(({ id }) =>
  this.customerService.deleteCustomer(id).pipe(...)
)
```

### concatMap

Pune request-urile la coada, in ordine.

Bun pentru:

- create;
- update;
- operatii unde ordinea conteaza.

In effects:

```ts
concatMap(({ payload }) =>
  this.customerService.createCustomer(payload).pipe(...)
)
```

### exhaustMap

Ignora actiuni noi pana cand request-ul curent se termina.

Bun pentru:

- load initial;
- submit unde nu vrei dublu click;
- login.

In effects:

```ts
exhaustMap(() =>
  this.customerService.getCustomers().pipe(...)
)
```

### Regula memorabila

```txt
switchMap  = ultimul castiga
mergeMap   = toate in paralel
concatMap  = toate in ordine
exhaustMap = primul castiga pana termina
```

---

## 20. NgRx Pe Inteles Practic

NgRx este pentru state global si fluxuri mai complexe.

Nu il folosesti pentru orice.

Il folosesti cand:

- mai multe componente au nevoie de aceleasi date;
- ai loading/error global;
- ai multe actiuni pe aceleasi entitati;
- vrei DevTools;
- vrei flow predictibil;
- vrei sa separi HTTP de componente.

### Flow NgRx

```txt
Component
  dispatch action

Effect
  face HTTP request

Success action
  trimite rezultatul

Reducer
  actualizeaza state-ul

Selector
  citeste datele

Component
  afiseaza datele
```

### Actions

Actions descriu ce s-a intamplat sau ce vrem sa se intample.

```ts
export const CustomersActions = createActionGroup({
  source: 'Customers',
  events: {
    'Load Customers': emptyProps(),
    'Load Customers Success': props<{ customers: Customer[] }>(),
    'Load Customers Failure': props<{ error: string }>(),
  },
});
```

Exemple de action names:

```txt
[Customers] Load Customers
[Customers] Load Customers Success
[Customers] Create Customer
[Customers] Delete Customer
```

### Reducer

Reducer-ul primeste state-ul vechi si action-ul, apoi returneaza state-ul nou.

Reducer-ul trebuie sa fie pur:

- fara HTTP;
- fara router.navigate;
- fara localStorage;
- fara random logic;
- fara modificat obiecte direct.

Exemplu:

```ts
on(CustomersActions.loadCustomers, (state) => ({
  ...state,
  loading: true,
  error: null,
}))
```

### Selectors

Selectorii citesc state-ul.

```ts
export const selectCustomersLoading = createSelector(
  selectCustomersState,
  (state) => state.loading,
);
```

Selector compus:

```ts
export const selectFilteredCustomers = createSelector(
  selectAllCustomers,
  selectSelectedStatus,
  selectSearchTerm,
  (customers, status, searchTerm) => {
    // filtrare
  },
);
```

### Effects

Effects fac side effects:

- HTTP;
- router navigation;
- localStorage;
- analytics.

Exemplu:

```ts
loadCustomers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(CustomersActions.loadCustomers),
    exhaustMap(() =>
      this.customerService.getCustomers().pipe(
        map((customers) => CustomersActions.loadCustomersSuccess({ customers })),
        catchError(() =>
          of(CustomersActions.loadCustomersFailure({ error: 'Could not load customers.' })),
        ),
      ),
    ),
  ),
);
```

### Effect fara dispatch

Pentru navigare:

```ts
navigateAfterCreate$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(CustomersActions.createCustomerSuccess),
      tap(({ customer }) => {
        this.router.navigate(['/customers', customer.id]);
      }),
    ),
  { dispatch: false },
);
```

### Entity Adapter

NgRx Entity te ajuta sa gestionezi liste de entitati.

In loc de:

```ts
customers.map(...)
customers.filter(...)
```

folosesti:

```ts
customersAdapter.addOne(customer, state)
customersAdapter.upsertOne(customer, state)
customersAdapter.removeOne(id, state)
customersAdapter.setAll(customers, state)
```

State-ul devine:

```ts
{
  ids: ['1', '2'],
  entities: {
    '1': {...},
    '2': {...},
  },
  loading: false,
  error: null,
}
```

### Cand folosesti NgRx vs service simplu?

Pentru `tickets`, service simplu este suficient:

```txt
TicketsPage -> TicketService -> signal state
```

Pentru `customers`, NgRx are sens:

```txt
CustomersPage
CustomerCreatePage
CustomerEditPage
CustomerDetailsPage
CustomerCard
Filters
Search
Status updates
CRUD complet
```

---

## 21. Interceptors

Interceptorii prind request-uri HTTP global.

Exemple de utilizare:

- adauga auth token;
- log request-uri;
- gestioneaza erori globale;
- adauga headers comune.

In `app.config.ts`:

```ts
provideHttpClient(
  withInterceptors([
    authInterceptor,
    httpLoggerInterceptor,
    httpErrorInterceptor,
  ]),
)
```

Un interceptor function-based arata asa:

```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer token',
    },
  });

  return next(authReq);
};
```

### Angular 15 / class-based

In proiecte mai vechi vezi:

```ts
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler) {
    return next.handle(req);
  }
}
```

Si provider:

```ts
{
  provide: HTTP_INTERCEPTORS,
  useClass: AuthInterceptor,
  multi: true,
}
```

---

## 22. Retete Pentru Taskuri Reale

### Task: Creeaza o pagina noua

1. Creezi folder:

```txt
src/app/feature/pages/page-name/
```

2. Creezi componenta.
3. Adaugi ruta in `feature.routes.ts`.
4. Daca ai link in navbar, adaugi `routerLink`.
5. Rulezi `tsc` si `ngc`.

### Task: Creeaza un feature simplu cu API

1. Model:

```ts
export type Product = {
  id: string;
  name: string;
};
```

2. Service:

```ts
getProducts() {
  return this.http.get<Product[]>(`${environment.apiUrl}/products`);
}
```

3. Page:

```ts
products = signal<Product[]>([]);
loading = signal(false);
error = signal<string | null>(null);
```

4. Load in `ngOnInit`.
5. Template cu `@if` si `@for`.

### Task: Creeaza formular de create

1. Creezi form group.
2. Adaugi validators.
3. In template folosesti `formGroup`, `formControlName`, `ngSubmit`.
4. In submit:

```ts
if (this.form.invalid) {
  this.form.markAllAsTouched();
  return;
}
```

5. Apelezi service.
6. Pe success faci navigate.
7. Pe error setezi mesaj.

### Task: Creeaza edit page

1. Ruta:

```ts
path: ':id/edit'
```

2. Citesti `id` din route.
3. Incarci entitatea prin resolver sau service.
4. Dai `patchValue` in form.
5. La submit faci `PATCH`.

### Task: Sterge entitate

```ts
deleteItem(id: string) {
  this.service.deleteItem(id).subscribe({
    next: () => this.router.navigate(['/items']),
    error: () => this.error.set('Could not delete item.'),
  });
}
```

Cu NgRx:

```ts
this.store.dispatch(ItemsActions.deleteItem({ id }));
```

### Task: Adauga search

Cu signals:

```ts
searchTerm = signal('');

filteredItems = computed(() => {
  const term = this.searchTerm().trim().toLowerCase();

  return this.items().filter((item) =>
    item.name.toLowerCase().includes(term),
  );
});
```

Template:

```html
<input
  type="search"
  [value]="searchTerm()"
  (input)="searchTerm.set($any($event.target).value)"
/>
```

### Task: Adauga loading/error/empty state

Template recomandat:

```html
@if (loading()) {
  <p>Loading...</p>
}

@if (error()) {
  <p>{{ error() }}</p>
}

@if (!loading() && !error()) {
  @for (item of items(); track item.id) {
    <article>{{ item.name }}</article>
  } @empty {
    <p>No items found.</p>
  }
}
```

---

## 23. Checklist Cand Primesti Un Task Angular

Cand primesti un task, intreaba-te:

```txt
1. Este pagina noua sau modificare de pagina existenta?
2. Exista deja feature folder?
3. Datele vin din API?
4. Trebuie model TypeScript nou?
5. Exista service sau trebuie creat?
6. Este state local sau state global?
7. Am nevoie de formular?
8. Am nevoie de routing param?
9. Am nevoie de guard/resolver?
10. Am loading/error/empty state?
11. Am validari?
12. Am verificat tsc/ngc?
```

### Daca este state local

Foloseste:

```txt
signals + service
```

### Daca este state global complex

Foloseste:

```txt
NgRx actions/effects/reducer/selectors
```

### Daca doar afisez date din Observable

Foloseste:

```txt
AsyncPipe
```

### Daca fac side effect

Foloseste:

```txt
subscribe manual sau NgRx effect
```

---

## 24. Angular Modern vs Angular 15

| Concept | Angular modern | Angular 15 / clasic |
|---|---|---|
| Component imports | `imports: []` in componenta | `imports` in `NgModule` |
| DI | `inject(Service)` | `constructor(private service: Service)` |
| Inputs | `input<T>()` | `@Input()` |
| Outputs | `output<T>()` | `@Output() EventEmitter` |
| If | `@if` | `*ngIf` |
| For | `@for` | `*ngFor` |
| Lazy routes | `loadChildren` catre `Routes` | `loadChildren` catre `NgModule` |
| Store feature | `provideState` | `StoreModule.forFeature` |
| Effects feature | `provideEffects` | `EffectsModule.forFeature` |
| Cleanup | `takeUntilDestroyed` | `Subject` + `takeUntil` + `ngOnDestroy` |
| Interceptors | function-based | class-based |

Nu trebuie sa alegi una "corecta" universal. Trebuie sa recunosti ambele stiluri, pentru ca la munca poti intra pe proiecte mai vechi.

---

## 25. Cum Folosesti Claude AI / AI Tools La Job

AI-ul este util, dar trebuie folosit ca un coleg care propune, nu ca o autoritate absoluta.

### Prompt bun pentru explicatie

```txt
Explica-mi componenta asta Angular pas cu pas.
Vreau sa inteleg ce face fiecare import, fiecare signal,
fiecare metoda si cum se leaga template-ul de TypeScript.
```

### Prompt bun pentru bug

```txt
Am eroarea asta in Angular:
[paste error]

Context:
- ruta este ...
- componenta este ...
- service-ul este ...

Te rog identifica cea mai probabila cauza si da-mi pasii de debug.
```

### Prompt bun pentru refactor

```txt
Vreau sa refactorizez aceasta componenta Angular fara sa schimb comportamentul.
Pastreaza logica existenta, dar imbunatateste lizibilitatea.
Explica fiecare schimbare.
```

### Prompt bun pentru invatare

```txt
Da-mi varianta moderna Angular si varianta Angular 15 pentru acelasi lucru.
Vreau sa inteleg diferentele, nu doar codul.
```

### Ce sa verifici mereu dupa AI

```txt
1. Importurile sunt corecte?
2. Codul respecta stilul proiectului?
3. Nu a inventat metode inexistente?
4. Nu a schimbat comportament fara sa spuna?
5. Template-ul compileaza?
6. TypeScript compileaza?
7. Exista loading/error handling?
8. Exista unsubscribe unde e nevoie?
```

Comenzi dupa orice schimbare:

```bash
npx tsc --noEmit -p tsconfig.app.json
npx ngc -p tsconfig.app.json
```

---

## 26. Mini Plan Pentru A Reproduce Proiectul De La Zero

### Pasul 1: Creezi app

```bash
ng new team-workboard
```

### Pasul 2: Adaugi routing principal

```txt
app.routes.ts
```

cu lazy routes pentru `customers` si `tickets`.

### Pasul 3: Adaugi fake API

```bash
npm install json-server --save-dev
```

`db.json`:

```json
{
  "customers": [],
  "tickets": []
}
```

Script:

```json
"api": "json-server --watch db.json --port 3000"
```

### Pasul 4: Feature simplu `tickets`

1. model;
2. service;
3. list page;
4. create page;
5. reactive form;
6. pipe;
7. route.

### Pasul 5: Feature complex `customers`

1. model;
2. service;
3. list page;
4. card component;
5. form component;
6. create/edit/details pages;
7. routing;
8. guard;
9. resolver;
10. NgRx actions;
11. reducer;
12. selectors;
13. effects;
14. entity adapter.

### Pasul 6: Environment

Adaugi:

```txt
src/environments/environment.ts
src/environments/environment.development.ts
```

si folosesti `environment.apiUrl`.

### Pasul 7: Verificari

```bash
npx tsc --noEmit -p tsconfig.app.json
npx ngc -p tsconfig.app.json
```

---

## 27. Ce Trebuie Sa Stii Foarte Bine Pentru Job

Prioritatea 1:

- componente;
- template syntax;
- routing;
- services;
- HttpClient;
- Reactive Forms;
- inputs/outputs;
- signals de baza;
- observables de baza;
- AsyncPipe;
- loading/error states.

Prioritatea 2:

- guards;
- resolvers;
- interceptors;
- environments;
- custom pipes;
- RxJS operators importanti;
- lazy loading.

Prioritatea 3:

- NgRx actions/reducers/selectors/effects;
- Entity adapter;
- feature store;
- DevTools;
- patterns precum facade.

Pentru inceput, daca stapanesti bine prioritatea 1 si 2, esti deja pregatit pentru foarte multe taskuri reale.

NgRx devine important cand proiectul il foloseste deja. Nu trebuie sa il bagi in orice feature.

---

## 28. Fraze Scurte De Retinut

```txt
Componenta afiseaza si reactioneaza.
Service-ul ia datele.
Route-ul decide ce pagina se vede.
Resolverul incarca date inainte de pagina.
Guard-ul decide daca intri pe pagina.
Form-ul gestioneaza input si validari.
Signal-ul tine state local simplu.
Observable-ul modeleaza valori asincrone in timp.
AsyncPipe afiseaza Observable in template si curata automat.
NgRx tine state global predictibil.
Effect-ul face side effects.
Reducer-ul schimba state-ul.
Selectorul citeste state-ul.
Environment-ul tine configurari pe medii.
Pipe-ul transforma valori pentru afisare.
```

---

## 29. Ordinea Recomandata De Recapitulare

1. Citeste `tickets` cap-coada.
2. Refa mental flow-ul:

```txt
/tickets -> TicketsPage -> TicketService -> HttpClient -> db.json
```

3. Citeste `new-ticket-page`.
4. Refa mental flow-ul:

```txt
form -> validators -> submit -> service.post -> navigate
```

5. Citeste `customers.routes.ts`.
6. Intelege:

```txt
lazy loading + guard + resolver + feature store
```

7. Citeste NgRx in ordinea:

```txt
actions -> effects -> reducer -> selectors -> component
```

8. Deschide DevTools si urmareste actions cand folosesti UI-ul.

---

## 30. Cand Esti Blocata/Blocat Pe Un Task

Foloseste acest mini-proces:

```txt
1. Ce ruta accesez?
2. Ce componenta se incarca?
3. Ce date trebuie sa aiba componenta?
4. Vin din input, service, resolver sau store?
5. Unde se face request-ul?
6. Unde se seteaza loading/error?
7. Ce afiseaza template-ul?
8. Exista eroare in console?
9. Trec tsc/ngc?
10. Pot izola problema intr-un fisier?
```

Daca poti raspunde la aceste intrebari, poti rezolva majoritatea taskurilor Angular de nivel junior-mid.

