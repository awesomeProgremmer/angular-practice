import { Component } from '@angular/core';
import { OrderPipe } from '../order.pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orderby',
  standalone: true,
  imports: [OrderPipe,CommonModule],
  templateUrl: './orderby.component.html',
  styleUrl: './orderby.component.css'
})
export class OrderbyComponent {

  users= [{ name: 'Kuntal', age:25},

    { name: 'Amit', age:22},
    { name: 'Riya', age:25}
  ]

}
