import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService, Movie } from './movie.service';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./movie-details.component.scss'],
  template: `
    <section *ngIf="loading" class="center" style="padding:3rem;">
      <div class="spinner" aria-hidden="true"></div>
    </section>

    <section *ngIf="!loading && movie" class="card form-card">
      <div class="row">
        <div style="flex:0 0 220px;">
          <img class="movie-poster" [src]="movie.poster" [alt]="movie.title + ' poster'" style="height:260px; border-radius:8px" />
        </div>
        <div style="flex:1; padding-left:1rem;">
          <h2>{{ movie.title }} <small class="muted">({{ movie.year }})</small></h2>
          <div class="muted">{{ movie.genres.join(', ') }} • ⭐ {{ movie.rating }}</div>
          <p class="muted spaced">{{ movie.overview }}</p>
          <div class="spaced">
            <button class="btn-primary" (click)="toggleFav()">{{ isFav() ? 'Remove Favorite' : 'Add Favorite' }}</button>
          </div>
        </div>
      </div>
    </section>
    <p *ngIf="!loading && !movie" class="muted">Movie not found.</p>
  `
})
export class MovieDetailsComponent {
  movie?: Movie;
  loading = true;

  constructor(route: ActivatedRoute, private movieService: MovieService, private favorites: FavoritesService) {
    const id = Number(route.snapshot.paramMap.get('id'));
    if (!Number.isNaN(id)) {
      // simulate async fetch so spinner can show briefly
      this.loading = true;
      setTimeout(() => {
        this.movie = this.movieService.getMovie(id);
        this.loading = false;
      }, 450);
    } else {
      this.loading = false;
    }
  }

  toggleFav() {
    if (!this.movie) return;
    this.favorites.toggleFavorite(this.movie.id);
  }

  isFav() {
    return !!this.movie && this.favorites.isFavorite(this.movie.id);
  }
}
