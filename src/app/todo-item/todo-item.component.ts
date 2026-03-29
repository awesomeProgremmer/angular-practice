import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [],
  template: `<span>{{task}}</span>
  <button (click)="remove.emit(task)">remove</button>`,
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {

  @Input() task!:string ;
  @Output() remove = new EventEmitter<string>();

  onRemove(){
    this.remove.emit(this.task);

  }


}
