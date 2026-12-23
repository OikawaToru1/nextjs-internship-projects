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
import Link from "next/link";



interface MovieListProps {
  movies: Movie[];
  totalResults: number | string;
}

export default function MovieListComponent({ movies, totalResults }: MovieListProps) {


  return (
    <div>
      {totalResults == 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {movies.map((movie) => (
            <Link href={`/movies/${movie.imdbID}`} key={movie.imdbID}>
              <Card
                key={movie.imdbID}
                className="relative mx-auto w-full max-w-sm pt-0"
              >
               <div className = "flex justify-center items-center h-80 w-full bg-neutral-900">
                <img
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  className="h-full object-cover"
                />
               </div>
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
                 
                </CardFooter>
              </Card>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}
