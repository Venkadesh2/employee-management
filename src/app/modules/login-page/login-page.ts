import { Component, Inject, OnInit, OnDestroy, inject } from '@angular/core';
import { MasterPage } from '../master-page/master-page';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { MasterServices } from '../master-services';
import { pipe, Subject, takeUntil } from 'rxjs'
import { rxResource } from '@angular/core/rxjs-interop';
import { error } from 'console';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage implements OnDestroy {
  form = inject(FormBuilder)
  destory$ = new Subject();
  masterService = inject(MasterServices);
  loginForm = this.form.group({
    userName: ['',[Validators.email,Validators.required,Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
    password: ['',[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]]
  })
  submit() {
    console.log("sdfghjkl")
    let user = this.loginForm.get('userName')!.value;
    let pass = this.loginForm.get('password')!.value;
    this.masterService.getLogin(user, pass).pipe(takeUntil(this.destory$)).subscribe({
      next: (res: any) => {
        if (res.result) {
        

        } else {
          console.log("")
        }
      }
      , error: (err: any) => console.log(err)
    }
    )

  }
  ngOnDestroy(): void {
    this.destory$.next("");
    this.destory$.complete();
  }
}
