export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface MovieList {
  movies: Movie[];
  totalResults: string;
}
