import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';

@Component({
  imports: [Header, Footer, ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  testimonyForm: FormGroup

  constructor(private fb: FormBuilder, private api: Api) {
    this.testimonyForm = this.fb.group({
      name: ["", [Validators.required, Validators.pattern("^[a-zA-Z ]+$")]],
      email: ["", [Validators.required, Validators.email]],
      feedback: ["", [Validators.required]]


    })

  }

addTestimony() {

  console.log("Submit function called");

  if (this.testimonyForm.valid) {

    console.log("Form is valid. Calling API");

    const name = this.testimonyForm.value.name;
    const email = this.testimonyForm.value.email;
    const feedback = this.testimonyForm.value.feedback;

    this.api.addFeedbackAPI({ name, email, feedback }).subscribe({
      next: (res: any) => {
        console.log("API response:", res);
        alert("Feedback submitted successfully");
        this.testimonyForm.reset();
      },
      error: (err: any) => {
        console.log("API error:", err);
      }
    });

  }
  else {
    console.log("Form is invalid");
    alert("Fill the form completely");
  }

}

}
