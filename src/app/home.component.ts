import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MovieService, Movie } from './movie.service';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrls: ['./home.component.scss'],
  template: `
    <section class="hero card spaced" *ngIf="featured">
      <div style="display:flex;gap:1rem;align-items:center;">
        <img [src]="featured.poster" [alt]="featured.title + ' poster'" style="width:140px;height:210px;object-fit:cover;border-radius:8px;" />
        <div>
          <h2>{{ featured.title }}</h2>
          <p class="muted">{{ featured.genres.join(', ') }} • {{ featured.year }} • ⭐ {{ featured.rating }}</p>
          <p class="muted" style="max-width:600px">{{ featured.overview }}</p>
        </div>
      </div>
    </section>

    <section class="spaced">
      <div class="row" style="justify-content:space-between;align-items:center;">
        <div>
          <h3>Browse</h3>
          <p class="muted">Discover movies by category or rating.</p>
        </div>
        <div class="row">
          <select class="field" [(ngModel)]="selectedCategory" (change)="applyFilters()">
            <option *ngFor="let c of categories" [value]="c">{{ c }}</option>
          </select>
          <select class="field" [(ngModel)]="sortOrder" (change)="applyFilters()">
            <option value="desc">Top Rated</option>
            <option value="asc">Lowest Rated</option>
          </select>
        </div>
      </div>

      <div class="movies-grid">
        <article *ngFor="let m of displayed" class="movie-card">
          <img class="movie-poster" [src]="m.poster" [alt]="m.title + ' poster'" loading="lazy">
          <div class="movie-body">
            <div class="movie-title">{{ m.title }}</div>
            <div class="movie-sub">{{ m.year }} • {{ m.genres.join(', ') }} • ⭐ {{ m.rating }}</div>
            <div class="row spaced">
              <a [routerLink]="['/movie', m.id]" class="btn-link">Details</a>
              <button (click)="toggleFav(m.id)" class="btn-primary">{{ isFav(m.id) ? 'Unfav' : 'Favorite' }}</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  `
})
export class HomeComponent {
  movies: Movie[] = [];
  displayed: Movie[] = [];
  categories: string[] = [];
  featured?: Movie;
  selectedCategory = 'All';
  sortOrder: 'desc' | 'asc' = 'desc';

  constructor(private movieService: MovieService, private favorites: FavoritesService) {
    this.movies = this.movieService.getMovies();
    this.categories = this.movieService.getCategories();
    this.featured = this.movies.length ? this.movies[0] : undefined;
    this.applyFilters();
  }

  toggleFav(id: number) {
    this.favorites.toggleFavorite(id);
  }

  isFav(id: number) {
    return this.favorites.isFavorite(id);
  }

  applyFilters() {
    const list = this.movieService.search('', this.selectedCategory);
    this.displayed = this.movieService.sortByRating(list, this.sortOrder === 'desc');
  }
}
