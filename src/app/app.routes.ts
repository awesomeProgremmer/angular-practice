        import { Routes } from '@angular/router';
        import { HomeComponent } from './home/home.component';
        import { AboutComponent } from './about/about.component';
        import { TodolistComponent } from './todolist/todolist.component';
import { DetailsComponent } from './details/details.component';
        

        export const routes: Routes = [
            {path:'home',
            component:HomeComponent,
            children:[
                { path:'details',
                  component:DetailsComponent,
                },

                {
                path:'details/:id',
                loadComponent: () => import('./details/details.component')
                .then(m => m.DetailsComponent)
                },
                {
                path:'status',
                loadComponent: () => import('./status/status.component')
                .then(m => m.StatusComponent)

                }
               
            ]
            

            },
            {path:'about',
            loadComponent: () => import('./about/about.component')
            .then (m => m.AboutComponent)   
            },
            {path:'todo',
            loadComponent: () => import('./todolist/todolist.component')
            .then(m => m.TodolistComponent)
            },
             {
                 path:'registration',
                 loadComponent: ()=> import('./registration/registration.component')
                 .then(m =>m.RegistrationComponent)
            },
            { path:'reactive-registration',
              loadComponent: () => import('./registration-reactive/registration-reactive.component')
              .then(m => m.RegistrationReactiveComponent)
            },

            {path:'', redirectTo:'home', pathMatch:'full'},
            {path:'**', redirectTo:'home'}


        ];
