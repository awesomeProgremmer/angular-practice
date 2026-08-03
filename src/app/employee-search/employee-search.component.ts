import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  map
} from 'rxjs';

import { ApiEmployeeSearchService } from '../api-employee-search.service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-employee-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './employee-search.component.html',
  styleUrls: ['./employee-search.component.css']
})
export class EmployeeSearchComponent {

  searchControl = new FormControl('');

  employees: Employee[] = [];

  constructor(private empApi: ApiEmployeeSearchService) {

    this.searchControl.valueChanges.pipe(

      debounceTime(500),

      distinctUntilChanged(),

      switchMap(searchText =>

        this.empApi.getEmployees().pipe(

          map(employees =>

            employees.filter(employee =>

              employee.name
                .toLowerCase()
                .startsWith((searchText ?? '').toLowerCase())

            )

          )

        )

      )

    ).subscribe(data => {

      this.employees = data;

      console.log(data);

    });

  }

}