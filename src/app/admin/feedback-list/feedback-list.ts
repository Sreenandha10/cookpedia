import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-feedback-list',
  standalone: false,
  styleUrl: './feedback-list.css',
  templateUrl: './feedback-list.html',
})
export class FeedbackList {
  api = inject(Api)
  feedBackList: any = signal([])

  ngOnInit() {
    this.getFeed()
  }

  getFeed() {
    this.api.allFeedAPI().subscribe((res:any)=>{
      console.log(res);
      this.feedBackList.set(res)
      
    })
  }

  updateFeed(id: string, status: string) {
    this.api.updateFeedAPI(id, status).subscribe((res: any) => {
      this.getFeed()
    })
  }
}
