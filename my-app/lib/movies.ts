import {cacheLife} from "next/cache";
import {Movie, MovieList} from "@/types/movie";

export async function fetchBatmanMovies(){
    "use cache";
    cacheLife("hours");
  const response = await fetch(
    "http://www.omdbapi.com/?&apikey=eb287502&s=batman&page=1",
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const res = await response.json();
  const data: MovieList = {
    movies: res.Search || [],
    totalResults: res.totalResults || "0",
  };


  console.log("Fetched data from API:", data);

  return data as MovieList;
}