import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./favorites.component.scss'],
  template: `
    <section>
      <h2>Your Favorites</h2>
      <p *ngIf="items.length === 0" class="muted">No favorites yet.</p>
      <div *ngIf="items.length > 0" class="movies-grid spaced">
        <article *ngFor="let m of items" class="movie-card">
          <img class="movie-poster" [src]="m.poster" [alt]="m.title + ' poster'" loading="lazy">
          <div class="movie-body">
            <div class="movie-title">{{ m.title }}</div>
            <div class="movie-sub">{{ m.year }}</div>
            <div class="row spaced">
              <a [routerLink]="['/movie', m.id]" class="btn-link">Details</a>
              <button (click)="toggle(m.id)" class="btn-primary">Remove</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  `
})
export class FavoritesComponent {
  items: any[] = [];

  constructor(private favorites: FavoritesService) {
    this.items = this.favorites.getFavorites();
  }

  toggle(id: number) {
    this.favorites.toggleFavorite(id);
    this.items = this.favorites.getFavorites();
  }
}
