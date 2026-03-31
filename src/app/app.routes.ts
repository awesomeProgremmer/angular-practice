    import { Routes } from '@angular/router';
    import { HomeComponent } from './home/home.component';
    import { AboutComponent } from './about/about.component';
    import { TodolistComponent } from './todolist/todolist.component';
import { LiveSearchComponent } from './live-search/live-search.component';
import { OperatorDemoComponent } from './operator-demo/operator-demo.component';
import { OrderbyComponent } from './orderby/orderby.component';
    

    export const routes: Routes = [
        {path:'home',
        component:HomeComponent,
        children:[
            {
            path:'details',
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
          path:'live-search',
          component:LiveSearchComponent

        },

        {
          path:'operators',
          component:OperatorDemoComponent

        },
        {
          path:'pipe',
          component:OrderbyComponent

        },
        {path:'', redirectTo:'home', pathMatch:'full'},
        {path:'**', redirectTo:'home'}


    ];
