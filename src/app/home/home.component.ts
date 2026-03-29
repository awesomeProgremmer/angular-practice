import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from '../details/details.component';
import { User } from '../user';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterOutlet, RouterLink,CommonModule,DetailsComponent ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
  })
  export class HomeComponent implements OnInit {
    users: any[]= [];
    selectedUser: User | null = null;

    totalUser: number = 0;

    constructor(private userService: UserService){

    }

   ngOnInit() {
    // Call service to get users
    this.userService.getUsers().subscribe({
      next: (data: any[]) =>{
        this.users = data;
        this.totalUser = data.length;
           console.log('Total User:',this.totalUser)
      
      },
     error: (err) =>{
      console.log('Error:',err)

     } ,

     complete: () => {
      console.log('done')
     }
    }
    );
  }
  
  selectUser(user:User){
    this.selectedUser = user;
  }


  }
