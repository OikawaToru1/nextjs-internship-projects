import {cacheLife} from "next/cache";
import {Movie, MovieList} from "@/types/movie";

export async function fetchBatmanMovies(){
    "use cache";
    cacheLife("hours");
  const response = await fetch(
    `https://www.omdbapi.com/?&apikey=${process.env.OMDB_API_KEY}&s=avengers&page=1`,
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const res = await response.json();
  const data: MovieList = {
    movies: res.Search || [],
    totalResults: res.totalResults || "0",
  };


  

  return data as MovieList;
}