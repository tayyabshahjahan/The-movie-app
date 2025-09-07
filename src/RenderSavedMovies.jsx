import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import RenderFavourtieMovies from "./RenderFavourtieMovies";
import RenderWatchLaterMovies from "./RenderWatchLaterMovies";
import RenderReviwedMoives from "./RenderReviwedMovies";

const RenderSavedMovies = () => {
  const [reviwedMovies, setReviwedMovies] = useState([]);
  const [favouriteMovies, setFavouritesMovies] = useState([]);
  const [watchLaterMovies, setWatchLaterMovies] = useState([]);
  const [showMovies, setShowMovies] = useState(true);

  const updateShowMovies = (state) => {
    setShowMovies(state);
  };

  useEffect(() => {
    const favourties = JSON.parse(localStorage.getItem("favMovies")) || [];
    const reviwed = JSON.parse(localStorage.getItem("revMovies")) || [];
    const watchLater = JSON.parse(localStorage.getItem("laterMovies")) || [];
    setFavouritesMovies(favourties);
    setReviwedMovies(reviwed);
    setWatchLaterMovies(watchLater);
  }, []);

  const updateFavourites = (movie) => {
    setFavouritesMovies((prev) => {
      const updated = [...prev, movie];
      localStorage.setItem("favMovies", JSON.stringify(updated));
      return updated;
    });
  };

  const updateReviwed = (movie) => {
    setReviwedMovies((prev) => {
      const updated = [...prev, movie];
      localStorage.setItem("revMovies", JSON.stringify(updated));
      return updated;
    });
  };

  const updateWatchLater = (movie) => {
    setWatchLaterMovies((prev) => {
      const updated = [...prev, movie];
      localStorage.setItem("laterMovies", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <>
      <SearchBar
        updateFavs={updateFavourites}
        updateRevs={updateReviwed}
        updateLaters={updateWatchLater}
        updateShowMovies={updateShowMovies}
      />
      {showMovies && (
        <div className="flex justify-around items-start">
          <div className="p-5 rounded-lg mt-5   shadow-lg shadow-white/30 ">
            <RenderFavourtieMovies movies={favouriteMovies} />
          </div>
          <div className="p-5 rounded-lg mt-5   shadow-lg shadow-white/30 ">
            <RenderReviwedMoives movies={reviwedMovies} />
          </div>
          <div className="p-5 rounded-lg mt-5   shadow-lg shadow-white/30 ">
            <RenderWatchLaterMovies movies={watchLaterMovies} />
          </div>
        </div>
      )}
    </>
  );
};

export default RenderSavedMovies;
