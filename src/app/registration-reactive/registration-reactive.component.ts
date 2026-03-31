import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators ,ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-registration-reactive',
  standalone:true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './registration-reactive.component.html',
  styleUrl: './registration-reactive.component.css'
})
export class RegistrationReactiveComponent {
  registrationForm: FormGroup;

  constructor(private fb: FormBuilder){
    this.registrationForm = this.fb.group({
      name:['',[Validators.required,Validators.minLength(3)]],
       email:['',[Validators.required,Validators.email]],
        phone:['',[Validators.required,Validators.pattern('[0-9]{10}')]]

    });
  }




 onSubmit() {
   console.log('Form valid?', this.registrationForm.valid);
  console.log('Form errors:', this.registrationForm.value);
  
  if (this.registrationForm.invalid) return;
  console.log('form submitted', this.registrationForm.value);
}


print(){
  console.log('only test log', 'this for testing log');
}

}
