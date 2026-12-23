import {cacheLife} from "next/cache";
import {Movie, MovieList, MovieDetail} from "@/types/movie";

export async function fetchBatmanMovies(){
    "use cache";
    cacheLife("hours");
  const response = await fetch(
    `https://www.omdbapi.com/?&apikey=${process.env.OMDB_API_KEY}&s=batman&page=1`,
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const res = await response.json();
  console.log("Fetched data from OMDB API:", res); // Log the fetched data for debugging
  const data: MovieList = {
    movies: res.Search || [],
    totalResults: res.totalResults || "0",
  };


  

  return data as MovieList;
}

export async function fetchMovieById(movieId: string) : Promise<MovieDetail > {
  "use cache";
  cacheLife("hours");
  const response = await fetch(
    `https://www.omdbapi.com/?&apikey=${process.env.OMDB_API_KEY}&i=${movieId}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const movie: MovieDetail = await response.json();
  return movie;
}