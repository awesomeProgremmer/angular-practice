import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  tap
} from 'rxjs/operators';

import { of } from 'rxjs';

import { UserService } from '../services/user.service';
import { User } from '../models/user';

@Component({
  selector: 'app-user-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './user-search.component.html',
  styleUrl: './user-search.component.css'
})
export class UserSearchComponent implements OnInit {

  private readonly destroyRef = inject(DestroyRef);

  searchControl = new FormControl('', { nonNullable: true });

  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.searchUsers();
  }

  private searchUsers(): void {

    this.searchControl.valueChanges.pipe(

      debounceTime(500),
 tap(v => console.log('RAW:', v, new Date().toISOString())),

      debounceTime(500),

      tap(v => console.log('DEBOUNCED:', v, new Date().toISOString())),

      switchMap(searchText => {
        if (searchText.trim().length < 3) {
          return of<User[]>([]);
        } 
        return this.userService.searchUsers(searchText).pipe(
          catchError(error => {
            console.error(error);
            return of<User[]>([]);
          })
        );
      }),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe((users: User[]) => {
      this.users = users;
    });

  }

}