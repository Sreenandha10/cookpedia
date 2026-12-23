import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
  api=inject(Api)
  allRecipe:any=signal([])
  searchKey:string=""
  ngOnInit(){
    this.getRecipe()
  }

  getRecipe(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      console.log(res);
      this.allRecipe.set(res)
      
    })
  }

  dltRecipe(id:string){
    this.api.dltRecipeAPI(id).subscribe((res:any)=>{
      this.getRecipe()
    })
  }
}
