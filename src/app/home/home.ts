import { Component, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';

@Component({
  imports: [Header, Footer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  api = inject(Api)
  allRecipes: any = signal([])
  feedbackList: any = signal([])

  ngOnInit() {
    this.getRecipe()
    this.getFeedback();
  }

  getRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.allRecipes.set(res.slice(0, 4))
      // console.log(this.allRecipes());

      // console.log(res);

    })
  }

  getFeedback() {
    this.api.getFeedbackAPI().subscribe((res: any) => {
      console.log(res);
      this.feedbackList.set(res)
    })
  }

}
