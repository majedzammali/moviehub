import { Injectable } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  year: number;
  overview: string;
  genres: string[];
  rating: number;
  poster: string;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private movies: Movie[] = [
    { id: 1, title: 'The Shawshank Redemption', year: 1994, overview: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', genres: ['Drama', 'Crime'], rating: 9.3, poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
    { id: 2, title: 'The Godfather', year: 1972, overview: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', genres: ['Crime', 'Drama'], rating: 9.2, poster: 'https://image.tmdb.org/t/p/w500/rPdtLWNsZmAtoZl9PK7S2wE3qiS.jpg' },
    { id: 3, title: 'The Dark Knight', year: 2008, overview: 'Batman faces the Joker, a criminal mastermind who thrusts Gotham into anarchy and forces the hero to confront his own moral limits.', genres: ['Action', 'Crime', 'Drama'], rating: 9.0, poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
    { id: 4, title: 'Pulp Fiction', year: 1994, overview: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', genres: ['Crime', 'Drama'], rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/dM2w364MScsjFf8pfMbaWUcWrR.jpg' },
    { id: 5, title: 'The Lord of the Rings: The Return of the King', year: 2003, overview: 'Gandalf and Aragorn lead the World of Men against Sauron’s army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.', genres: ['Adventure', 'Fantasy'], rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
    { id: 6, title: 'Forrest Gump', year: 1994, overview: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other history unfold through the perspective of an Alabama man with an IQ of 75.', genres: ['Drama', 'Romance'], rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/clolk7rB5lAjs41SD0Vt6IXYLMm.jpg' },
    { id: 7, title: 'Inception', year: 2010, overview: 'A thief who steals corporate secrets through use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.', genres: ['Action', 'Science Fiction'], rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg' },
    { id: 8, title: 'Fight Club', year: 1999, overview: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more.', genres: ['Drama'], rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg' },
    { id: 9, title: 'The Matrix', year: 1999, overview: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.', genres: ['Action', 'Science Fiction'], rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
    { id: 10, title: 'Interstellar', year: 2014, overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.', genres: ['Adventure', 'Science Fiction', 'Drama'], rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { id: 11, title: 'The Lion King', year: 1994, overview: 'A young lion prince flees his kingdom after the murder of his father, only to learn the true meaning of responsibility and bravery.', genres: ['Animation', 'Family'], rating: 8.5, poster: 'https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg' },
    { id: 12, title: 'The Avengers', year: 2012, overview: 'Earth’s mightiest heroes must come together and learn to fight as a team if they are to stop the mischievous Loki.', genres: ['Action', 'Adventure', 'Science Fiction'], rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg' },
    { id: 13, title: 'Titanic', year: 1997, overview: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.', genres: ['Drama', 'Romance'], rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },
    { id: 14, title: 'Gladiator', year: 2000, overview: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.', genres: ['Action', 'Drama'], rating: 8.5, poster: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg' },
    { id: 15, title: 'Joker', year: 2019, overview: 'In Gotham City, a failed comedian embarks on a downward spiral of social isolation and nihilism, creating chaos.', genres: ['Crime', 'Drama', 'Thriller'], rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg' },
    { id: 16, title: 'Parasite', year: 2019, overview: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', genres: ['Comedy', 'Drama', 'Thriller'], rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
    { id: 17, title: 'The Silence of the Lambs', year: 1991, overview: 'A young F.B.I. cadet must confide in an incarcerated and manipulative killer to receive his help on catching another serial killer.', genres: ['Crime', 'Drama', 'Thriller'], rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg' },
    { id: 18, title: 'Spirited Away', year: 2001, overview: 'During her family’s move to the suburbs, a sullen 10-year-old enters a world of spirits and must find her way to save her parents.', genres: ['Animation', 'Family', 'Fantasy'], rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg' },
    { id: 19, title: 'Back to the Future', year: 1985, overview: 'Marty McFly, a teenager, is accidentally sent 30 years into the past in a time-traveling DeLorean invented by his friend.', genres: ['Adventure', 'Comedy', 'Science Fiction'], rating: 8.5, poster: 'https://image.tmdb.org/t/p/w500/pTpxQB1N0waaSc3OSn0e9oc8kx9.jpg' },
    { id: 20, title: 'The Departed', year: 2006, overview: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in Boston.', genres: ['Crime', 'Drama', 'Thriller'], rating: 8.5, poster: 'https://image.tmdb.org/t/p/w500/oTB9vGIBacH5aQNS0pUM74QSWuf.jpg' }
  ];

  getMovies(): Movie[] {
    return [...this.movies];
  }

  getMovie(id: number): Movie | undefined {
    return this.movies.find(m => m.id === id);
  }

  /**
   * Search by title or overview (case-insensitive). Optionally filter by category.
   */
  search(query: string, category?: string): Movie[] {
    const q = (query || '').trim().toLowerCase();
    const genre = category && category !== 'All' ? category : null;
    return this.movies.filter(m => {
      const matchesQuery = !q || m.title.toLowerCase().includes(q) || m.overview.toLowerCase().includes(q) || m.genres.some(g => g.toLowerCase().includes(q));
      const matchesGenre = !genre || m.genres.includes(genre);
      return matchesQuery && matchesGenre;
    });
  }

  getCategories(): string[] {
    const set = new Set<string>();
    this.movies.forEach(m => m.genres.forEach(g => set.add(g)));
    return ['All', ...Array.from(set)];
  }

  /**
   * Sort movies by rating (desc or asc)
   */
  sortByRating(list: Movie[], desc = true): Movie[] {
    return [...list].sort((a, b) => desc ? b.rating - a.rating : a.rating - b.rating);
  }
}
