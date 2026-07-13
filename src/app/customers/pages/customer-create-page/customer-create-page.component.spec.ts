import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerCreatePage } from './customer-create-page.component';

describe('CustomerCreatePage', () => {
  let component: CustomerCreatePage;
  let fixture: ComponentFixture<CustomerCreatePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerCreatePage],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerCreatePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
