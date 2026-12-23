import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-download-list',
  standalone: false,
  styleUrl: './download-list.css',
  templateUrl: './download-list.html',
})
export class DownloadList {

  downloads:any=signal([])
  api=inject(Api)

  ngOnInit(){
    this.getDownloads()
  }

  getDownloads(){
    this.api.alldwnldsAPI().subscribe((res:any)=>{
    console.log(res);
    this.downloads.set(res)
    
  })
  }
}
