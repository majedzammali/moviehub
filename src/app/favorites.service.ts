import { Injectable } from '@angular/core';
import { MovieService, Movie } from './movie.service';

const STORAGE_KEY = 'moviehub.favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private ids = new Set<number>();

  constructor(private movieService: MovieService) {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw) as number[];
        this.ids = new Set(arr);
      }
    } catch {
      this.ids = new Set();
    }
  }

  private save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(this.ids)));
    } catch {
      // ignore
    }
  }

  toggleFavorite(id: number) {
    if (this.ids.has(id)) this.ids.delete(id);
    else this.ids.add(id);
    this.save();
  }

  isFavorite(id: number) {
    return this.ids.has(id);
  }

  getFavorites(): Movie[] {
    const all = this.movieService.getMovies();
    return all.filter(m => this.ids.has(m.id));
  }
}
