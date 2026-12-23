import { Suspense } from "react";
import MovieListComponent from "./MovieList";
import {type Movie , type MovieList} from "@/types/movie";
import { fetchBatmanMovies } from "@/lib/movies";
import Loading from "./loading";
import Error from "./error";


export default async function MoviesPage() {
  return (
    <div className="w-screen p-10 h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Movies Page</h1>
      <Suspense
        fallback={<Loading />}
      >
        <Movies />
      </Suspense>
    </div>
  );
}

async function Movies() {
  const {movies, totalResults}: MovieList =  await fetchBatmanMovies();
  return <MovieListComponent movies={movies} totalResults={totalResults} />;
}
