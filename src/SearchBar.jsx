import { useState, useEffect } from "react";
import fetchMovies from "./fetchMovies";
import RenderSearchedMovies from "./RenderSearchedMovies";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
export default function SearchBar({
  updateFavs,
  updateRevs,
  updateLaters,
  updateShowMovies,
}) {
  const [movieName, setMovieName] = useState("");
  const [moviesData, setMoviesData] = useState([]);
  const [showInput, setShowInput] = useState(true);

  const updateShowInput = (value) => {
    setMovieName("");
    setShowInput(value);
  };

  const updateMovieName = (evt) => {
    setMovieName(evt.target.value);
  };

  useEffect(() => {
    const timeout = setTimeout(async () => {
      const movieData = await fetchMovies({ movieName });
      setMoviesData(() => movieData);
    }, 500);
    return () => clearTimeout(timeout);
  }, [movieName]);

  return (
    <>
      {showInput && (
        <div className="w-full flex justify-center items-center bg-gradient-to-r from-indigo-700 to-indigo-950 sm:py-3 md:py-4 text-white">
          <div className="relative">
            <input
              type="text"
              name="movieName"
              id="movieName"
              value={movieName}
              onChange={updateMovieName}
              placeholder="Moive Name"
              className=" border-2 border-gray-300 bg-white/5 focus:bg-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-600 focus:outline-none transition-colors ease-in-out duration-300 sm:w-75
              md:w-105 lg:w-135 md:py-1 px-3 pr-10 rounded-2xl"
            />
            <MagnifyingGlassIcon
              className="pointer-events-none absolute right-3 top-1/2 
                 h-5 w-5 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>
      )}
      <RenderSearchedMovies
        movies={{ moviesData }}
        updateInput={updateShowInput}
        updateFavs={updateFavs}
        updateRevs={updateRevs}
        updateLaters={updateLaters}
        updateShowMovies={updateShowMovies}
      />
    </>
  );
}
