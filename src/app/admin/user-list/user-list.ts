import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-user-list',
  standalone: false,
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList {
  api = inject(Api)
  allUsers:any=signal<any[]>([])

  ngOnInit(){
    this.getAllUsers()
  }

  getAllUsers() {
    this.api.allUserAPI().subscribe((res: any) => {
      console.log(res);
      this.allUsers.set(res)

    })
  }
}
