import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {

  user = {
    name: '',
    email:'',
    phone:''
  };
  onSubmit(){
     alert('Form Submitted!'); //
    console.log('Form Submitted!', this.user);
  }

}
