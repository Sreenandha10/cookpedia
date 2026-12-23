import { Component, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../pipes/search-pipe';
import {NgxPaginationModule} from 'ngx-pagination'
@Component({
  imports: [Header, Footer, RouterLink, FormsModule, SearchPipe,NgxPaginationModule],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  p:number=1
  allRecipes: any = signal([])
  dummyRecipe: any = signal([])
  cuisineArray: any = []
  mealTypeArray: any = []
  searchKey: string = ""
  api = inject(Api)
  router = inject(Router)

  ngOnInit() {
    this.getRecipe()
  }

  getRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.allRecipes.set(res)
      this.dummyRecipe.set(res)
      // console.log(this.allRecipes());
      res.forEach((recipe: any) => {
        !this.cuisineArray.includes(recipe.cuisine) && this.cuisineArray.push(recipe.cuisine)
        // console.log(this.cuisineArray);
      })
      res.forEach((recipe: any) => {
        recipe.mealType.forEach((meal: string) => {
          !this.mealTypeArray.includes(meal) && this.mealTypeArray.push(meal)
        })
      })
    })
  }

  filterRecipe(key: string, value: string) {
    this.allRecipes.set(this.dummyRecipe().filter((recipe: any) => recipe[key].includes(value)))
  }

  viewRecipe(id: string) {
    if (sessionStorage.getItem('token')) {
      this.router.navigateByUrl(`/view/recipe/${id}`)
    }
    else {
      alert("Please login to get ful access to our recipe details")
    }
  }
}
