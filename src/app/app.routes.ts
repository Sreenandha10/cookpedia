import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Recipes } from './recipes/recipes';
import { View } from './view/view';
import { SaveRecipe } from './save-recipe/save-recipe';
import { Profile } from './profile/profile';
import { Pnf } from './pnf/pnf';
import { userGuardGuard } from './guards/user-guard-guard';
import { adminGuardGuard } from './guards/admin-guard-guard';


export const routes: Routes = [
    { path: 'admin',canActivate:[adminGuardGuard], loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule) },
    { path: '', component: Home, title: 'Home' },
    { path: 'about', component: About, title: 'About' },
    { path: 'contact', component: Contact, title: 'Contact' },
    { path: 'login', component: Login, title: 'Login' },
    { path: 'register', component: Register, title: 'Register' },
    { path: 'recipes', component: Recipes, title: 'Recipes' },
    { path: 'profile', canActivate:[userGuardGuard], component: Profile, title: 'Profile' },
    { path: 'view/recipe/:id', canActivate:[userGuardGuard],  component: View, title: 'View' },
    { path: 'save/recipes', canActivate:[userGuardGuard],  component: SaveRecipe, title: 'SaveRecipe' },
    { path: '**', component: Pnf, title: 'Page Not Found' },

];
