import { useState } from "react";
import CLickedMovieBox from "./ClickedMovieBox";
import { motion, AnimatePresence } from "framer-motion";
const RenderSearchedMovies = ({
  movies,
  updateInput,
  updateFavs,
  updateRevs,
  updateLaters,
  updateShowMovies,
}) => {
  const movie = movies.moviesData;
  const [movieClicked, setMovieClicked] = useState({});

  const upadteMovieClicked = (movie) => {
    setMovieClicked(movie);
    updateInput(false);
    updateShowMovies(false);
  };

  return (
    <>
      {Object.keys(movieClicked).length === 0 && movie && (
        <div>
          <div className=" w-135  mt-1 bg-[linear-gradient(to_right,#05102d,#0d0d0d) bg-white/5  mx-auto rounded-lg grid  border-indigo-400 ring-2 ring-indigo-600">
            <AnimatePresence>
              {movie.map((mov) => {
                return (
                  <motion.div
                    key={mov.id}
                    onClick={() => upadteMovieClicked(mov)}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="h-25 flex gap-2  hover:bg-white/10 transition-colors ease-in-out duration-300 px-1 py-2 border-b border-black-950 "
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w154${mov.poster_path}`}
                      alt={mov.title}
                      className="h-full"
                    />

                    <span>{mov.title}</span>
                    <span className="ml-auto">{mov.release_date}</span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}
      <CLickedMovieBox
        movie={movieClicked}
        updateClick={upadteMovieClicked}
        updateInput={updateInput}
        updateFavs={updateFavs}
        updateRevs={updateRevs}
        updateLaters={updateLaters}
        updateShowMovies={updateShowMovies}
      />
    </>
  );
};
export default RenderSearchedMovies;
