import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { SearchComponent } from './search.component';
import { MovieDetailsComponent } from './movie-details.component';
import { FavoritesComponent } from './favorites.component';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'search', component: SearchComponent },
	{ path: 'movie/:id', component: MovieDetailsComponent },
	{ path: 'favorites', component: FavoritesComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: '**', redirectTo: '' }
];
