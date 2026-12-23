import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators,  ReactiveFormsModule, } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  imports: [ ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  registerForm:FormGroup

  constructor(private fb:FormBuilder, private api:Api, private router:Router){

    this.registerForm = fb.group({
  name: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]]
})
  }

  register(){
    if(this.registerForm.valid){
      const name=this.registerForm.value.name
      const email=this.registerForm.value.email
      const password=this.registerForm.value.password

      this.api.registerAPI({name,email,password}).subscribe({
        next:(res:any)=>{
          // console.log(res);
          this.router.navigateByUrl('/login')
          this.registerForm.reset()
        },
        error:(rsn:any)=>{
          // console.log(rsn);
          alert(rsn.error)
        }
      })
    }
    else{
      alert("Invalid form")
    }
  }
}
