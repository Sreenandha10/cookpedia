import { Component, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../services/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';


@Component({
  imports: [Header, Footer, RouterLink],
  selector: 'app-view',
  styleUrl: './view.css',
  templateUrl: './view.html',
})
export class View {
  ar = inject(ActivatedRoute)
  api = inject(Api)

  recipeId: string = ""
  recipeDetails: any = signal({})
  relatedRecipes: any = signal({})


  ngOnInit() {
    this.ar.params.subscribe((params: any) => {
      // console.log(params.id);
      this.recipeId = params.id
      this.getDetails()

    })
  }

  getDetails() {
    this.api.getRecipeAPI(this.recipeId).subscribe((res: any) => {
      console.log(res);
      this.recipeDetails.set(res)
      this.getRelatedRecipe(this.recipeId, res.cuisine)
    })
  }

  getRelatedRecipe(id: string, cuisine: string) {
    this.api.getRelatedRecipeAPI(id, cuisine).subscribe((res: any) => {
      console.log(res);
      this.relatedRecipes.set(res)

    })
  }

  saveRecipe() {
    this.api.saveRecipeAPI(this.recipeDetails()).subscribe({
      next: (res: any) => {
        alert("recipe added to your collection")
      },
      error: (rsn: any) => {
        alert(rsn.error)
      }
    })
  }

  generatePdf() {
    const pdf = new jsPDF
    pdf.setFontSize(16)
    pdf.setTextColor('red')
    pdf.text(this.recipeDetails.name, 10, 10)
    pdf.setFontSize(12)
    pdf.setTextColor('black')
    pdf.text(`Cuisine:${this.recipeDetails().cuisine}`,10,20)
    pdf.text(`Servings:${this.recipeDetails().servings}`,10,25)
    pdf.text(`Mode Of Cooking:${this.recipeDetails().difficulty}`,10,30)
    pdf.text(`Total Preperation Time:${this.recipeDetails().prepTimeMinutes}`,10,35)
    pdf.text(`Total Cooking Time:${this.recipeDetails().cookTimeMinutes}`,10,40)
    pdf.text(`Total Calories Per Servings:${this.recipeDetails().caloriesPerServing}`,10,45)

    let head=[['Ingredients','Instructions']]
    let body=[[this.recipeDetails().ingredients, this.recipeDetails().instructions]]
    autoTable(pdf,{head,body,startY:50})
    pdf.output('dataurlnewwindow')
    pdf.save('download-recipe.pdf')


  }

  downloadRecipe(){
    this.api.downloadRecipeAPI(this.recipeDetails()).subscribe((res:any)=>{
      this.generatePdf()
      this.api.getChartData()
    })
  }
}
