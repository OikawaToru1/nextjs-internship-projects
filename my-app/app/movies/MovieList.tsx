"use client";

import type { Movie } from "@/types/movie";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";



interface MovieListProps {
  movies: Movie[];
  totalResults: number | string;
}

export default function MovieListComponent({ movies, totalResults }: MovieListProps) {
    console.log("Rendering MovieListComponent with movies:", movies);
    console.log("Total results:", totalResults);
  return (
    <div>
      <h2 className="flex justify-center mb-6 text-2xl font-bold text-center">
        List of movies : <p className="text-lg">Total Results: {totalResults}</p>
      </h2>

      {totalResults == 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {movies.map((movie) => (
            <Card key={movie.imdbID} className="relative mx-auto w-full max-w-sm pt-0">
              <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
              />
              <CardHeader>
                <CardAction>
                  <Badge variant="secondary">{movie.Year}</Badge>
                </CardAction>
                <CardTitle>{movie.Title}</CardTitle>
                <CardDescription>
                  <p>Type: {movie.Type}</p>
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full">View Detail</Button>
              </CardFooter>
            </Card>
          ))}
        </ul>
      )}
    </div>
  );
}
