import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import {environment}from '../../environments/environment' 


@Service()
export class MasterServices {

    constructor(){}
    http=inject(HttpClient);
    baseUrl=environment.API_URL
    // login Api
    getLogin(user:any,pass:any){  
        // console.log("iside")
     return  this.http.post(`${this.baseUrl}login`,{'userName':user,'password':pass});
    }
}
