import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class App {
  protected readonly title = signal('customer-desk');

  // list = [1, 2, 3, 4, 5, 6];

  // count = 0;

  // increment() {
  //   this.count += 1;
  // }

  // data = '';

  // handleData(e: any) {
  //   this.data = e.target.value;
  // }

  // refreshInput() {
  //   this.data = '';
  // }
}
