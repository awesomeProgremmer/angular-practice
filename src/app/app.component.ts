import { Component } from '@angular/core';
import { RxjsPipeDemoComponent } from './components/rxjs-pipe-demo/rxjs-pipe-demo.component';
import { EmployeeSearchComponent } from "./employee-search/employee-search.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ EmployeeSearchComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}