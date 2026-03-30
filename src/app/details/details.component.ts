import { Component, OnInit } from '@angular/core';
import { User } from '../user';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
   user: User| null = null;

  constructor(private userService: UserService,
    private router: ActivatedRoute
  ){

  }

  ngOnInit() {
  // This updates EVERY TIME id changes! ✅
  this.router.paramMap.subscribe(params => {
    const id = params.get('id');
    console.log('ID:', id);

    if(id) {
      this.userService.getUserById(+id).subscribe({
        next: (data) => {
          this.user = data;
        },
        error: (err) => {
          console.log('err:', err);
        },
        complete: () => {
          console.log('completed');
        }
      });
    }
  });
}
}
