import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [CommonModule,FormsModule,TodoItemComponent],
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css'
})
export class TodolistComponent {
  tasks :  string[] = [ "learn-Angular", "Build ToDo App"];

  newTask:string='';  

  addTask(){
    if(this.newTask.trim()!=""){
     this.tasks.push(this.newTask);
     this.newTask = "";
    }
  }

  removeTask(task:string){
    this.tasks = this.tasks.filter(h => h!=task)
  }


  trckByTask(index:number, task:string): string{
    return task;
  }


}
