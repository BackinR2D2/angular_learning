import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { map, switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
// import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-customer-details-page',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './customer-details-page.component.html',
  styleUrl: './customer-details-page.component.scss',
})
export class CustomerDetailsPage implements OnInit {
  id = signal<string>('');

  ngOnInit(): void {
    this.route.paramMap.pipe(map((params) => params)).subscribe((param) => {
      this.id.set(param.get('id') ?? '');
    });
  }
  private route = inject(ActivatedRoute);
  private customerService = inject(CustomerService);

  // log() {
  //   console.log(this.id);
  // }

  customer$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => this.customerService.getCustomerById(id)),
  );
}
