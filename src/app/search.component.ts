import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MovieService, Movie } from './movie.service';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrls: ['./search.component.scss'],
  template: `
    <section>
      <h2>Search</h2>
      <div class="row" style="gap:.5rem;align-items:center;">
        <div class="search-bar">
          <input class="search-input" [(ngModel)]="query" placeholder="Search movies..." (keyup.enter)="doSearch()" />
          <button class="search-btn" (click)="doSearch()">Search</button>
        </div>
        <select class="field" [(ngModel)]="selectedCategory" (change)="doSearch()">
          <option *ngFor="let c of categories" [value]="c">{{ c }}</option>
        </select>
      </div>

      <div class="spaced">
        <div class="movies-grid">
          <article *ngFor="let m of results" class="movie-card">
            <img class="movie-poster" [src]="m.poster" [alt]="m.title + ' poster'" loading="lazy">
            <div class="movie-body">
              <div class="movie-title">{{ m.title }}</div>
              <div class="movie-sub">{{ m.year }} • {{ m.genres.join(', ') }} • ⭐ {{ m.rating }}</div>
              <div class="row spaced">
                <a [routerLink]="['/movie', m.id]" class="btn-link">Details</a>
                <button (click)="toggleFav(m.id)" class="btn-primary">{{ isFav(m.id) ? 'Unfav' : 'Fav' }}</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `
})
export class SearchComponent {
  query = '';
  results: Movie[] = [];
  categories: string[] = [];
  selectedCategory = 'All';

  constructor(private movieService: MovieService, private favorites: FavoritesService) {
    this.results = this.movieService.getMovies();
    this.categories = this.movieService.getCategories();
  }

  doSearch() {
    this.results = this.movieService.search(this.query, this.selectedCategory);
  }

  toggleFav(id: number) { this.favorites.toggleFavorite(id); }
  isFav(id: number) { return this.favorites.isFavorite(id); }
}
