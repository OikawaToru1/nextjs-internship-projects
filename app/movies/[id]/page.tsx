import { Suspense } from "react";
import { notFound } from "next/navigation";
import { fetchMovieById } from "@/lib/movies";

export default function MoviePage({
    params
}: {
    params : Promise<{id : string}>
}){
    return (
      <div className="w-screen p-10 h-screen">
        <Suspense fallback={<div>Loading...</div>}>
          <MovieDetail params={params} />
        </Suspense>
      </div>
    );

}

async function MovieDetail({
    params
} : {
    params : Promise<{id: string}>
}){
    const {id} = await params;
    const movie = await fetchMovieById(id);
   
   const hasPoster = movie.Poster && movie.Poster !== "N/A";
   const isNA = (val?: string) => !val || val === "N/A";

   return (
     <main className="min-h-screen w-full bg-white px-6 py-10 text-black sm:px-10 lg:px-16">
       {!movie || movie.Response === "False" ? (
         <div className="py-12 text-black">Movie not found.</div>
       ) : (
         <article className="mx-auto w-full max-w-7xl">
           <div className="grid gap-10 md:grid-cols-[340px_minmax(0,1fr)] lg:grid-cols-[400px_minmax(0,1fr)]">
             {/* Poster */}
             <div className="w-full md:sticky md:top-10 md:self-start">
               <div className="aspect-2/3 w-full overflow-hidden rounded-xl bg-gray-100">
                 {movie.Poster && movie.Poster !== "N/A" ? (
                   <img
                     src={movie.Poster}
                     alt={`${movie.Title} poster`}
                     className="h-full w-full object-cover"
                   />
                 ) : (
                   <div className="flex h-full items-center justify-center text-sm text-gray-500">
                     No Poster Available
                   </div>
                 )}
               </div>
             </div>

             {/* Details */}
             <div className="min-w-0 space-y-8">
               <header className="space-y-3 border-b border-gray-200 pb-6">
                 <div className="flex flex-wrap items-baseline gap-3">
                   <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
                     {movie.Title}
                   </h1>
                   {movie.Year && movie.Year !== "N/A" && (
                     <span className="text-xl font-normal text-gray-500">
                       ({movie.Year})
                     </span>
                   )}
                   {movie.Type && movie.Type !== "N/A" && (
                     <span className="rounded bg-gray-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-black">
                       {movie.Type}
                     </span>
                   )}
                 </div>

                 <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-700">
                   {[
                     movie.Rated && movie.Rated !== "N/A"
                       ? `Rated ${movie.Rated}`
                       : null,
                     movie.Released && movie.Released !== "N/A"
                       ? movie.Released
                       : null,
                     movie.Runtime && movie.Runtime !== "N/A"
                       ? movie.Runtime
                       : null,
                     movie.Genre && movie.Genre !== "N/A" ? movie.Genre : null,
                   ]
                     .filter(Boolean)
                     .map((item, idx) => (
                       <span key={item} className="flex items-center gap-3">
                         {idx > 0 && <span className="text-gray-300">•</span>}
                         <span>{item}</span>
                       </span>
                     ))}
                 </div>
               </header>

               {movie.Plot && movie.Plot !== "N/A" && (
                 <section aria-label="Plot">
                   <p className="max-w-3xl text-lg leading-relaxed text-black">
                     {movie.Plot}
                   </p>
                 </section>
               )}

               {Array.isArray(movie.Ratings) && movie.Ratings.length > 0 && (
                 <section
                   aria-label="Ratings"
                   className="flex flex-wrap gap-x-10 gap-y-4 border-y border-gray-200 py-6"
                 >
                   {movie.Ratings.map(
                     (rating: { Source: string; Value: string }) => (
                       <div key={rating.Source}>
                         <div className="text-xs font-medium uppercase tracking-wide text-gray-500">
                           {rating.Source}
                         </div>
                         <div className="mt-1 text-2xl font-bold text-black">
                           {rating.Value}
                         </div>
                       </div>
                     ),
                   )}
                 </section>
               )}

               <section aria-label="Credits and details">
                 <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                   {[
                     { label: "Director", value: movie.Director, span: false },
                     { label: "Writer", value: movie.Writer, span: false },
                     { label: "Language", value: movie.Language, span: false },
                     { label: "Country", value: movie.Country, span: false },
                     {
                       label: "Box Office",
                       value: movie.BoxOffice,
                       span: false,
                     },
                     {
                       label: "IMDb Votes",
                       value: movie.imdbVotes,
                       span: false,
                     },
                     { label: "Actors", value: movie.Actors, span: true },
                     { label: "Awards", value: movie.Awards, span: true },
                   ]
                     .filter((item) => item.value && item.value !== "N/A")
                     .map(({ label, value, span }) => (
                       <div
                         key={label}
                         className={span ? "sm:col-span-2 lg:col-span-3" : ""}
                       >
                         <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                           {label}
                         </dt>
                         <dd className="mt-1 text-base text-black">{value}</dd>
                       </div>
                     ))}
                 </dl>
               </section>
             </div>
           </div>
         </article>
       )}
     </main>
   );
  


}