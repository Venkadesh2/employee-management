import { Component, Inject, OnInit, OnDestroy, inject } from '@angular/core';
import { MasterPage } from '../master-page/master-page';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { MasterServices } from '../master-services';
import { pipe, Subject, takeUntil } from 'rxjs'
import { rxResource } from '@angular/core/rxjs-interop';
import { error } from 'console';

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
    userName: [''],
    password: ['']
  })
  submit() {
    console.log("dsgffigjri");

    let user = this.loginForm.get('userName')!.value;
    let pass = this.loginForm.get('password')!.value;
    this.masterService.getLogin(user, pass).pipe(takeUntil(this.destory$)).subscribe({
      next: (res: any) => {
        if (res.result) {
          // console.log("welcome")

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
