import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  isLoggedIn: boolean = false
  username: string = ""
  router=inject(Router)

  ngOnInit() {
    if (sessionStorage.getItem('user') && sessionStorage.getItem('token')) {
      this.isLoggedIn = true
      this.username = JSON.parse(sessionStorage.getItem('user') || "").name
    }
    else {
      this.isLoggedIn = false
      this.username = ""
    }
  }

  logout(){
    sessionStorage.clear()
    this.isLoggedIn=false
    this.username=''
    this.router.navigateByUrl('/')
  }
}
