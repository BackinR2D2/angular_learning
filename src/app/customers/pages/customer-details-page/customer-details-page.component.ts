import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Store } from '@ngrx/store';
import { CustomersActions } from '../../store/customers.actions';

@Component({
  selector: 'app-customer-details-page',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './customer-details-page.component.html',
  styleUrl: './customer-details-page.component.scss',
})
export class CustomerDetailsPage implements OnInit {
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);
  private store = inject(Store);

  id = signal<string>('');

  customer$ = this.route.data.pipe(map((data) => data['customer']));

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        this.id.set(params.get('id') ?? '');
      });
  }

  handleDeleteCustomer() {
    const id = this.id();

    if (!id) {
      return;
    }

    this.store.dispatch(CustomersActions.deleteCustomer({ id }));
  }
}
