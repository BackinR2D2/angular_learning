# Claude AI Practical Workflow Manual

Manual practic pentru a folosi Claude AI la munca, mai ales pe proiecte Angular.

Scopul nu este sa "vibe-codezi", ci sa folosesti AI-ul ca:

- explicator;
- reviewer;
- partener de debugging;
- generator de idei;
- asistent pentru documentatie;
- ajutor pentru intelegerea unui codebase nou.

Regula principala:

```txt
AI-ul propune.
Tu verifici.
Codul, responsabilitatea si intelegerea raman la tine.
```

---

## 1. Ce Este Claude AI

Claude este un asistent AI bazat pe un LLM.

LLM inseamna:

```txt
Large Language Model
```

Adica un model antrenat sa inteleaga si sa genereze text, cod, explicatii, rezumate si raspunsuri pe baza contextului primit.

Claude nu "stie" codul tau automat. El intelege doar:

- ce ii scrii tu;
- fisierele pe care i le dai;
- capturi / texte / erori pe care le atasezi;
- contextul disponibil in conversatie;
- eventual tool-urile integrate in mediul companiei.

---

## 2. Cum Functioneaza Pe Scurt Un LLM

Un LLM primeste text si prezice urmatorul raspuns probabil, tinand cont de context.

Important:

```txt
LLM-ul nu gandeste ca un om.
LLM-ul nu compileaza codul automat.
LLM-ul nu garanteaza adevarul.
LLM-ul poate inventa metode, API-uri sau librarii.
```

Dar este foarte bun la:

- explicat concepte;
- gasit pattern-uri;
- transformat cod;
- comparat variante;
- generat exemple;
- facut checklist-uri;
- gasit cauze probabile pentru bug-uri;
- explicat erori.

---

## 3. Concepte Cheie: Context, Tokens, Hallucinations

### Context

Contextul este informatia pe care Claude o are intr-o conversatie.

Exemplu de context bun:

```txt
Lucrez intr-un proiect Angular 15.
Folosim NgRx, RxJS, Reactive Forms.
Am eroarea urmatoare...
Componenta este...
Service-ul este...
Ruta este...
```

Exemplu de context slab:

```txt
Nu merge pagina. Repara.
```

### Tokens

AI-ul nu vede textul exact ca oameni, ci in bucati numite tokens.

Cu cat ii dai mai mult context, cu atat poate raspunde mai bine, dar:

- raspunsul poate deveni mai lent;
- poate pierde detalii;
- poate amesteca informatii daca ii dai prea mult haotic.

### Hallucinations

Hallucination inseamna ca AI-ul poate da un raspuns care suna convingator, dar este gresit.

Exemple:

- inventeaza o metoda Angular care nu exista;
- foloseste API din alta versiune;
- propune import gresit;
- iti spune ca o eroare vine dintr-un fisier fara sa aiba dovezi;
- scrie cod care compileaza teoretic, dar nu se potriveste proiectului tau.

De aceea trebuie sa verifici mereu cu:

```bash
npx tsc --noEmit -p tsconfig.app.json
npx ngc -p tsconfig.app.json
```

---

## 4. Cum Sa Dai Context Bun

Prompt slab:

```txt
Fa-mi o pagina de tickets in Angular.
```

Prompt bun:

```txt
Lucrez intr-un proiect Angular standalone.
Folosim routing cu loadChildren, Reactive Forms si HttpClient.
Nu vreau NgRx pentru acest feature.

Vreau o pagina /tickets care:
- incarca tickets din TicketService;
- foloseste signals pentru loading/error/data;
- afiseaza @if si @for;
- are empty state.

Te rog da-mi pasii si explica fiecare decizie.
```

Prompt si mai bun:

```txt
Uite structura proiectului:

src/app/tickets/
  models/
  services/
  pages/

Uite modelul:
[paste code]

Uite service-ul:
[paste code]

Vreau sa adaug pagina TicketsPage, dar vreau sa inteleg codul.
Da-mi implementarea si explica:
- imports;
- signals;
- ngOnInit;
- subscribe;
- template bindings.
```

---

## 5. Formula Buna Pentru Prompturi

Foloseste structura:

```txt
Context:
Ce incerc sa fac:
Ce am deja:
Constrangeri:
Ce vreau de la tine:
Cum vreau raspunsul:
```

Exemplu:

```txt
Context:
Lucrez intr-un proiect Angular 15 cu NgRx si Reactive Forms.

Ce incerc sa fac:
Vreau sa adaug edit page pentru customers.

Ce am deja:
CustomerService are getCustomerById si updateCustomer.
Ruta este /customers/:id/edit.

Constrangeri:
Nu vreau facade pattern.
Vreau cod usor de inteles.

Ce vreau de la tine:
Da-mi pasii si explica fiecare bucata.

Cum vreau raspunsul:
Intai teoria scurta, apoi codul, apoi checklist de verificare.
```

---

## 6. Cum Folosesti Claude Pentru Angular

### 6.1 Explicarea Unei Componente

Prompt:

```txt
Explica-mi aceasta componenta Angular linie cu linie.
Vreau sa inteleg:
- fiecare import;
- ce face inject();
- ce fac signals;
- ce face ngOnInit;
- cum se leaga template-ul de componenta;
- ce s-ar face diferit in Angular 15.

[paste component]
```

### 6.2 Debugging

Prompt:

```txt
Am aceasta eroare in Angular:

[paste error]

Context:
- ruta accesata este ...
- componenta este ...
- service-ul este ...
- folosesc Angular standalone / Angular 15 / NgRx etc.

Te rog:
1. explica eroarea pe inteles simplu;
2. da-mi cele mai probabile cauze;
3. spune-mi ce fisiere sa verific;
4. propune fix minim.
```

### 6.3 Code Review

Prompt:

```txt
Fa code review pe acest cod Angular.
Te rog cauta:
- bug-uri;
- memory leaks;
- imports inutile;
- probleme de typing;
- probleme de RxJS;
- probleme in template;
- locuri unde codul este prea complicat.

Nu rescrie tot codul. Da-mi intai observatiile.

[paste code]
```

### 6.4 Refactor

Prompt:

```txt
Refactorizeaza aceasta componenta Angular fara sa schimbi comportamentul.
Pastreaza stilul proiectului.
Nu introduce NgRx/facade daca nu este necesar.
Explica fiecare schimbare.

[paste code]
```

### 6.5 Generare Test De Intelegere

Prompt:

```txt
Vreau sa verific daca am inteles acest cod.
Da-mi 10 intrebari practice despre el, de la usor la mediu.
Nu-mi da raspunsurile pana nu incerc eu.

[paste code]
```

---

## 7. Claude Pentru Codebase Nou

Cand intri pe un proiect nou, nu incepe cu:

```txt
Explica-mi tot proiectul.
```

Mai bine:

```txt
Vreau sa inteleg structura acestui proiect Angular.
Uite lista principala de foldere:

[paste tree]

Te rog identifica:
- feature-urile principale;
- unde este routing-ul;
- unde sunt service-urile;
- daca se foloseste NgRx;
- daca proiectul e standalone sau module-based;
- ce fisiere ar trebui sa citesc primele.
```

Pentru un feature:

```txt
Vreau sa inteleg feature-ul customers.
Uite fisierele:
- customers.routes.ts
- customers-page.component.ts
- customer.service.ts
- customers.actions.ts
- customers.effects.ts
- customers.reducer.ts
- customers.selectors.ts

Te rog explica flow-ul:
route -> component -> action -> effect -> service -> reducer -> selector -> template.
```

---

## 8. Claude Pentru Erori Angular Comune

### Template error

Prompt:

```txt
Am eroare in template Angular:
[paste error]

Componenta:
[paste ts]

Template:
[paste html]

Verifica:
- lipsa imports in standalone component;
- pipe neimportat;
- directive neimportata;
- tipuri gresite;
- null/undefined in template.
```

### Routing error

Prompt:

```txt
Am problema de routing Angular.

app.routes.ts:
[paste]

feature.routes.ts:
[paste]

Cand intru pe ruta X se intampla Y.
Te rog verifica:
- ordinea rutelor;
- path-uri duplicate;
- lazy loading;
- children;
- redirectTo/pathMatch;
- guards/resolvers.
```

### NgRx error

Prompt:

```txt
Am eroare NgRx:
[paste error]

Actions:
[paste]

Reducer:
[paste]

Selectors:
[paste]

Effects:
[paste]

Component:
[paste]

Te rog verifica:
- feature key;
- provideState / StoreModule.forFeature;
- selector pe state undefined;
- action payload mismatch;
- reducer care nu seteaza state corect.
```

---

## 9. Claude Pentru RxJS

Prompt bun:

```txt
Explica-mi ce operator RxJS ar trebui sa folosesc aici:

Context:
- userul tasteaza intr-un search input;
- fac request la API;
- vreau sa ignor request-urile vechi daca userul tasteaza din nou.

Compara switchMap, mergeMap, concatMap, exhaustMap.
Da-mi recomandarea si exemplu.
```

Raspunsul pe care ar trebui sa il astepti:

```txt
switchMap
```

Pentru ca ultimul request este singurul relevant.

Alt prompt:

```txt
Am un submit button pentru login.
Nu vreau dublu submit daca userul apasa de doua ori rapid.
Ce operator RxJS e potrivit si de ce?
```

Raspuns asteptat:

```txt
exhaustMap
```

Pentru ca primul request ramane activ si urmatoarele sunt ignorate pana se termina.

---

## 10. Claude Pentru Formulare

Prompt:

```txt
Am acest Reactive Form Angular:

[paste form]

Vreau sa adaug:
- validator custom;
- mesaj de eroare in template;
- disable cat timp se face submit;
- reset dupa succes.

Da-mi varianta moderna si explica.
```

Prompt pentru debugging formular:

```txt
Formularul meu Angular nu trimite valorile corect.

TypeScript:
[paste]

Template:
[paste]

Te rog verifica:
- formControlName gresit;
- lipsa ReactiveFormsModule;
- getRawValue vs value;
- control disabled;
- validators;
- submit event.
```

---

## 11. Claude Pentru NgRx

Claude este util la NgRx pentru ca flow-ul are multe fisiere.

Prompt bun:

```txt
Vreau sa adaug actiunea deleteCustomer in NgRx.

Am aceste fisiere:
[paste actions]
[paste reducer]
[paste effects]
[paste service]

Te rog spune-mi exact ce trebuie modificat in fiecare fisier:
- action request/success/failure;
- effect;
- reducer;
- component dispatch.

Nu introduce facade pattern.
```

Prompt pentru bug:

```txt
Action-ul se vede in Redux DevTools, dar UI-ul nu se actualizeaza.

Uite:
- action;
- reducer;
- selector;
- component.

Te rog verifica de ce selectorul nu primeste state-ul actualizat.
```

---

## 12. Cum Verifici Codul Primit De La Claude

Checklist obligatoriu:

```txt
1. Exista importuri corecte?
2. Componenta standalone are tot ce foloseste in imports?
3. Tipurile TypeScript sunt corecte?
4. Codul respecta versiunea Angular a proiectului?
5. Nu foloseste API-uri inexistente?
6. Nu a schimbat arhitectura fara motiv?
7. Exista loading/error?
8. Exista unsubscribe unde e nevoie?
9. Exista validari pentru form?
10. Se potriveste cu stilul proiectului?
```

Comenzi:

```bash
npx tsc --noEmit -p tsconfig.app.json
npx ngc -p tsconfig.app.json
```

Verificari manuale:

```txt
1. Deschid pagina in browser.
2. Verific console errors.
3. Verific Network tab.
4. Testez happy path.
5. Testez error/empty state.
6. Testez refresh pe ruta directa.
7. Testez formular invalid.
```

---

## 13. Cum Sa Nu Folosesti Claude

Nu folosi Claude asa:

```txt
Fa-mi tot proiectul.
```

De ce?

Pentru ca vei primi mult cod pe care nu il intelegi.

Nu folosi Claude asa:

```txt
Repara tot.
```

Mai bine izoleaza problema.

Nu accepta cod fara sa rulezi verificari.

Nu copia cod daca nu intelegi:

- de ce exista fiecare import;
- unde se foloseste fiecare metoda;
- cum se leaga template-ul;
- ce se intampla la error;
- ce se intampla la refresh;
- daca state-ul este local sau global.

---

## 14. Workflow Recomandat La Munca

Cand primesti task:

```txt
1. Citesc taskul.
2. Gasesc feature-ul afectat.
3. Citesc routing-ul.
4. Citesc componenta principala.
5. Citesc service-ul.
6. Verific daca exista NgRx.
7. Imi fac un plan scurt.
8. Cer lui Claude confirmare pe plan, nu cod complet.
9. Implementez eu.
10. Cer review pe codul meu.
11. Rulez tsc/ngc/teste.
12. Testez in browser.
```

Prompt pentru pasul 8:

```txt
Am acest task:
[paste task]

Am gasit aceste fisiere relevante:
[list]

Planul meu este:
1. ...
2. ...
3. ...

Te rog verifica daca planul are riscuri sau daca imi scapa ceva.
Nu scrie cod inca.
```

Prompt pentru pasul 10:

```txt
Am implementat acest task.
Te rog fa review pe schimbari.
Prioritizeaza bug-uri, edge cases, typing, Angular best practices.

[paste diff sau fisiere]
```

---

## 15. Prompturi Pregatite Pentru Proiectul Tau

### Explica feature simplu

```txt
Explica-mi feature-ul tickets din proiectul meu Angular.
Vreau flow-ul complet:
route -> page -> service -> HttpClient -> db.json -> template.
Explica si de ce nu am nevoie de NgRx aici.
```

### Explica feature complex

```txt
Explica-mi feature-ul customers din proiectul meu Angular.
Vreau sa inteleg:
- lazy routes;
- guards;
- resolvers;
- NgRx actions/effects/reducer/selectors;
- cum ajunge un customer in template.
```

### Cere exercitiu

```txt
Da-mi un task mic pentru proiectul meu Angular, bazat pe ce exista deja.
Vreau sa exersez:
- Reactive Forms;
- service HTTP;
- routing;
- signals.

Nu-mi da solutia direct. Da-mi doar cerinta si 2 hint-uri.
```

### Cere comparatie Angular modern vs Angular 15

```txt
Arata-mi cum se face acelasi lucru in Angular modern standalone si in Angular 15 cu NgModule.
Conceptul este:
[routing / guard / resolver / input-output / interceptor / NgRx feature]
```

---

## 16. Ce Trebuie Sa Stii Despre Claude La Interviu Sau La Job

Nu trebuie sa poti explica matematica din spate.

Trebuie sa poti spune:

```txt
Claude este un asistent AI bazat pe LLM.
Il folosesc pentru explicatii, debugging, review si documentatie.
Nu il tratez ca sursa absoluta de adevar.
Verific codul generat cu TypeScript, Angular compiler si testare manuala.
Ii dau context clar si cer raspunsuri structurate.
Nu trimit date sensibile daca politica firmei nu permite.
```

Foarte important:

```txt
Respect politica firmei privind date confidentiale.
```

Nu trimiti catre AI:

- secrets;
- tokens;
- parole;
- date personale;
- chei private;
- informatii confidentiale;
- cod proprietar daca firma interzice.

Daca firma ofera Claude intern, probabil exista reguli specifice. Respecta acele reguli.

---

## 17. Mini Cheat Sheet

```txt
Vreau explicatie       -> cere linie cu linie
Vreau bug fix          -> da eroare + fisiere + ruta
Vreau review           -> cere bug-uri si riscuri, nu rescriere totala
Vreau sa invat         -> cere intrebari, hint-uri, comparatii
Vreau refactor         -> cere comportament neschimbat
Vreau prompt bun       -> da context, constrangeri, format dorit
Vreau siguranta        -> nu trimite date sensibile
Vreau validare         -> ruleaza tsc/ngc si testeaza in browser
```

---

## 18. Regula Finala

Cel mai bun mod de a folosi Claude:

```txt
Nu "scrie cod in locul meu".

Ci:

"Ajuta-ma sa inteleg problema,
sa aleg abordarea corecta,
sa verific codul meu
si sa invat din ce schimb."
```

Asa ramai tu developerul, iar AI-ul devine un accelerator.

