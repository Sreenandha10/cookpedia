import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  loginForm: FormGroup

  constructor(private fb: FormBuilder, private api: Api, private router: Router) {

    this.loginForm = fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    })
  }

  login() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email
      const password = this.loginForm.value.password

      this.api.loginAPI({ email, password }).subscribe({
        next: (res: any) => {
          // console.log(res);
          sessionStorage.setItem('user', JSON.stringify(res.user))
          sessionStorage.setItem('token', res.token)
          this.loginForm.reset()
          if (res.user.role == 'User') {
            this.router.navigateByUrl('/')
          }
          else {
            console.log("Admin login successful");
            this.api.getChartData()
            this.router.navigateByUrl('/admin')
            
          }

        },
        error: (rsn: any) => {
          // console.log(rsn);
          alert(rsn.error)

        }

      })


    }
    else {
      alert("Invalid form")
    }
  }
}
