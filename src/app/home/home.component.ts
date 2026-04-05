import { Component, OnInit } from '@angular/core';
import { Route, Router, RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from '../details/details.component';
import { User } from '../user';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterOutlet, RouterLink,CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
  })
  export class HomeComponent implements OnInit {
    users: any[]= [];
    selectedUser: User | null = null;

    totalUser: number = 0;

    currentPage = 0;
pageSize = 2;

get pagedUsers() {
  const start = this.currentPage * this.pageSize;
  return this.users.slice(start, start + this.pageSize);
}

get totalPages() {
  return Math.ceil(this.users.length / this.pageSize);
}

prevPage() { if (this.currentPage > 0) this.currentPage--; }
nextPage() { if (this.currentPage < this.totalPages - 1) this.currentPage++; }

    constructor(private userService: UserService,
      private router: Router
    ){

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
      console.log('home:done ')
     }
    }
    );
  }
  
  selectUser(user:User){
    this.selectedUser = user;
  }

  goToDetails(id: number){
    console.log('Button clicked! id:', id); // 
    this.router.navigate(['/home/details',id])

  }


  }
