import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { UserList } from './user-list/user-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { RecipeList } from './recipe-list/recipe-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Sidebar } from './sidebar/sidebar';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../pipes/search-pipe';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    Dashboard,
    DownloadList,
    UserList,
    FeedbackList,
    RecipeList,
    ManageRecipe,
    Sidebar,
  ],
  imports: [CommonModule, AdminRoutingModule, FormsModule, SearchPipe,MatDatepickerModule,MatCardModule],
})
export class AdminModule { }
