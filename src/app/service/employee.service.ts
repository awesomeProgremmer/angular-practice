  import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: Employee[]  = [
     {
      id: 1,
      name: 'John',
      salary: 50000,
      active: true
    },
    {
      id: 2,
      name: 'Alice',
      salary: 45000,
      active: false
    },
    {
      id: 3,
      name: 'Bob',
      salary: 60000,
      active: true
    }
  ];

  getEmployees():Employee[]{
     return this.employees;
  }
}
