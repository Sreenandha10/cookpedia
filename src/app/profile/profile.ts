import { Component, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';

@Component({
  imports: [Header, Footer],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  downloadList: any = signal([])
  profilePic = signal("https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=")
  api = inject(Api)

  ngOnInit() {
    this.getDwnloads()
    const user = JSON.parse(sessionStorage.getItem("user") || "")
    if (user.profile) {
      this.profilePic.set(user.profile)
    }
  }

  getDwnloads() {
    this.api.getdownloadsAPI().subscribe((res: any) => {
      console.log(res);
      this.downloadList.set(res)
    })
  }

  getFile(e: any) {
    let uploadFile = e.target.files[0]
    const fr = new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload = (event: any) => {
      console.log(event.target.result)

      this.profilePic.set(event.target.result)
    }
  }

  updateProfile() {
    this.api.editProfileAPI({ profilePic: this.profilePic() }).subscribe((res: any) => {
      console.log(res);
      sessionStorage.setItem("user",JSON.stringify(res))
      this.profilePic.set(res.profile)
      alert("profile updated successfully")
    })
  }
}
