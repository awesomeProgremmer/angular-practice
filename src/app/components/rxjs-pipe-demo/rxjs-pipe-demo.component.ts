import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { filter, from, map } from 'rxjs';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../service/employee.service';

@Component({
  selector: 'app-rxjs-pipe-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rxjs-pipe-demo.component.html',
  styleUrl: './rxjs-pipe-demo.component.css'
})
export class RxjsPipeDemoComponent {

  processedEmployees: Employee[] = [];

  constructor(private service: EmployeeService) {}

  processEmployees() {

    this.processedEmployees = [];

    const employeeObservable = from(this.service.employees);

    employeeObservable.pipe(
      filter(e => e.active===true),
      map(e => ({
        ...e,
        salary: e.salary + 5000
      }))

    ).subscribe(employee => {

      console.log(employee);

      this.processedEmployees.push(employee);

    });

  }

}