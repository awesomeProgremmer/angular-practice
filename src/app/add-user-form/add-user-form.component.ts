import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { UserService } from '../services/user.service';
import { CanComponentDeactivate } from '../guards/can-deactivate.guard';



@Component({
  selector: 'app-add-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-user-form.component.html',
  styleUrl: './add-user-form.component.css'
})
export class AddUserFormComponent implements CanComponentDeactivate {

  userForm: FormGroup;

  submitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.userService.createUser(this.userForm.value).subscribe({
      next: (user) => {
        this.submitting = false;
        this.successMessage = `User "${user.name}" added successfully.`;
        this.userForm.reset();
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = 'Failed to add user. Please try again.';
        console.error(err);
      }
    });
  }

  get name() {
    return this.userForm.get('name');
  }

  get email() {
    return this.userForm.get('email');
  }

    canDeactivate(): boolean {
    if (this.userForm.dirty && !this.successMessage) {
      return confirm('You have unsaved changes. Leave without saving?');
    }
    return true;
  }
}