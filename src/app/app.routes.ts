import { Routes } from '@angular/router';
import { LayoutPage } from './modules/layout-page/layout-page';


export const routes: Routes = [

    {
        path:"",redirectTo:"loginPage",pathMatch:"full"
    },
    {
        path:"loginPage",loadComponent:()=>import('./modules/login-page/login-page').then(l=>l.LoginPage)
    },
    {
        path:"adaimPage",
        component:LayoutPage,
        children:[
            {path:"Dashboard",
            loadComponent:()=>import('./modules/dashboard/dashboard').then(d=>d.Dashboard)
            },
            {
                path:"Employee",
                loadComponent:()=>import("./modules/employee-list/employee-list").then(e=>e.EmployeeList)
            }
        ]
    }
];
