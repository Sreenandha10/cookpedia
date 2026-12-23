import { Component, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Api } from '../services/api';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  imports: [Header,Footer,CommonModule,RouterModule,RouterLink],
  selector: 'app-save-recipe',
  styleUrl: './save-recipe.css',
  templateUrl: './save-recipe.html',
})
export class SaveRecipe {
  api=inject(Api)
  savedRecipe:any=signal([])
  ngOnInit(){
    this.getRecipe()
  }
  getRecipe(){
    this.api.getsaveRecipeAPI().subscribe((res:any)=>{
      console.log(res);
      this.savedRecipe.set(res);
    })
  }

  dltRecipe(id:string){
    this.api.dltsaveRecipeAPI(id).subscribe((res:any)=>{
      this.getRecipe()
    })
  }
}
