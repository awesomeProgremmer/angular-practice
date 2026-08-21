import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-interceptor-demo';


  private userService = inject(UserService);

  users: any[] = [];

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (response) => {
        console.log('Users:', response);
        this.users = response.users;
      },  
      error: (error) => {
        console.error('Error:', error);
      }
    });
  }
}
