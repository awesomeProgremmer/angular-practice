import { Routes } from '@angular/router';
import { UserSearchComponent } from './user-search/user-search.component';
import { AddUserFormComponent } from './add-user-form/add-user-form.component';
import { canDeactivateGuard } from './guards/can-deactivate.guard';

export const routes: Routes = [
  { path: '', component: UserSearchComponent },
  {
    path: 'add-user',
    component: AddUserFormComponent,
    canDeactivate: [canDeactivateGuard]
  },
  { path: '**', redirectTo: '' }
];

