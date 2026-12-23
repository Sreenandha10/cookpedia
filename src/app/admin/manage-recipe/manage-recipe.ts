import { Component, inject, Input } from '@angular/core';
import { Api } from '../../services/api';
import { recipeModel } from '../../model/recipeModel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  styleUrl: './manage-recipe.css',
  templateUrl: './manage-recipe.html',
})
export class ManageRecipe {
  @Input() id!: string
  cuisineArray: any = []
  mealTypeArray: any = []
  recipeDetails: recipeModel = {}
  ingredientsArray: any = []
  instructionArray: any = []
  mealArray: any = []

  api = inject(Api)
  router = inject(Router)
  ngOnInit() {
    this.getRecipe()
  }

  getRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      if (this.id) {
        this.recipeDetails = res.find((item: any) => item._id == this.id)
        this.ingredientsArray = this.recipeDetails.ingredients
        this.instructionArray = this.recipeDetails.instructions
        this.mealArray = this.recipeDetails.mealType



      }
      // console.log(this.allRecipes());
      // get cuisines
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

  addIngredients(ingredientInput: any) {
    if (ingredientInput.value) {
      this.ingredientsArray.push(ingredientInput.value)
      ingredientInput.value = ""
      console.log(this.ingredientsArray)
    }

  }

  addInstructions(instructionInput: any) {
    if (instructionInput.value) {
      this.instructionArray.push(instructionInput.value)
      instructionInput.value = ""
      // console.log(this.ingredientsArray)
    }

  }

  removeIngredients(ing: string) {
    this.ingredientsArray = this.ingredientsArray.filter((item: string) => item != ing)
  }

  removeInstructions(ins: string) {
    this.instructionArray = this.instructionArray.filter((item: string) => item != ins)
  }

  addMealType(event: any) {
    if (event.target.checked) {
      !this.mealArray.includes(event.target.name) && this.mealArray.push(event.target.name)
    }
    else {
      this.mealArray = this.mealArray.filter((item: any) => item != event.target.name)
    }
  }

  removeMealType(meal: string) {
    this.mealArray = this.mealArray.filter((item: any) => item != meal)
  }

  addRecipe() {
    // console.log(this.recipeDetails);
    this.recipeDetails.ingredients = this.ingredientsArray
    this.recipeDetails.instructions = this.instructionArray
    this.recipeDetails.mealType = this.mealArray

    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = this.recipeDetails

    if (name && ingredients!.length > 0 && instructions!.length > 0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length > 0) {
      // api call
      this.api.addRecipeAPI(this.recipeDetails).subscribe({
        next: (res: any) => {
          alert("recipe added successfully")
          this.recipeDetails = {}
          this.ingredientsArray = []
          this.instructionArray = []
          this.mealArray = []
          this.router.navigateByUrl('/admin/recipe-list')
        },
        error: (reason: any) => {
          alert(reason.error)
          this.recipeDetails.name = ""
        }
      })
    }
    else {
      alert("fill the form completely")
    }
  }

  updateRecipe() {
    // console.log(this.recipeDetails);
    this.recipeDetails.ingredients = this.ingredientsArray
    this.recipeDetails.instructions = this.instructionArray
    this.recipeDetails.mealType = this.mealArray

    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = this.recipeDetails

    if (name && ingredients!.length > 0 && instructions!.length > 0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length > 0) {
      // api call
      this.api.editRecipeAPI(this.id, this.recipeDetails).subscribe((res: any) => {
        alert("recipe updated successfully")
        this.recipeDetails = {}
        this.ingredientsArray = []
        this.instructionArray = []
        this.mealArray = []
        this.router.navigateByUrl('/admin/recipe-list')

      })

    }
    else {
      alert("fill the form completely")
    }
  }
}
