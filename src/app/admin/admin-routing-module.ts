import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { UserList } from './user-list/user-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { RecipeList } from './recipe-list/recipe-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';

const routes: Routes = [
  // http://localhost:53299/admin
  {path:"",component:Dashboard,title:'Admin Dashboard'},
  {path:"download-list",component:DownloadList,title:'Recipe Download List'},
   {path:"recipe-list",component:RecipeList,title:'Recipe Download List'},
   {path:"user-list",component:UserList,title:'User List'},
   {path:"feedback-list",component:FeedbackList,title:'Feedback List'},
   {path:"add-recipe",component:ManageRecipe,title:'Add Recipe'},
    {path:"edit-recipe/:id",component:ManageRecipe,title:'Edit Recipe'},





];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
