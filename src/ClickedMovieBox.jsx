import { ArrowLeftIcon } from "@heroicons/react/24/outline";
const CLickedMovieBox = ({
  movie,
  updateClick,
  updateInput,
  updateFavs,
  updateRevs,
  updateLaters,
  updateShowMovies,
}) => {
  const favourties = JSON.parse(localStorage.getItem("favMovies")) || [];
  const reviwed = JSON.parse(localStorage.getItem("revMovies")) || [];
  const watchLater = JSON.parse(localStorage.getItem("laterMovies")) || [];
  const handleUpdateClick = () => {
    updateClick({});
    movie = {};
    updateInput(true);
    updateShowMovies(true);
  };

  return (
    <>
      <div>
        {Object.keys(movie).length > 0 && (
          <div className="">
            <div className="relative">
              <button
                onClick={handleUpdateClick}
                className="flex gap-2 ml-2 mt-2 border border-blue-500 py-2 px-4 hover:bg-blue-300 hover:text-blue-900 transition-colors ease-in-out duration-200"
              >
                <ArrowLeftIcon className="w-7 h-7 " />
                Go Back
              </button>
            </div>
            <div className="w-200 mx-auto text-center mt-2 border border-indigo-400 rounded-lg p-8">
              <img
                src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`}
                alt={movie.title}
                className="mx-auto"
              />
              <div className="mt-3">
                <h3>{movie.title}</h3>
                <h4>{movie.release_date}</h4>
                <p className="my-3">{movie.overview}</p>
              </div>
              <div className="flex gap-4 mt-6">
                {reviwed.some((mov) => mov.id === movie.id) ? (
                  <button className=" flex-1 bg-green-700 ring-2 ring-green-900 px-3 py-1 rounded-xl">
                    Movie Reviewed
                  </button>
                ) : (
                  <button
                    onClick={() => updateRevs(movie)}
                    className=" flex-1 bg-blue-700 px-3 py-1 rounded-xl hover:bg-blue-300 hover:text-blue-900 ring-2 ring-blue-900 transition-colors ease-in-out duration-200 "
                  >
                    Review
                  </button>
                )}
                {watchLater.some((mov) => mov.id === movie.id) ? (
                  <button className=" flex-1 bg-green-700 ring-2 ring-green-900 px-3 py-1 rounded-xl ">
                    Added to watch later
                  </button>
                ) : (
                  <button
                    onClick={() => updateLaters(movie)}
                    className="flex-1 bg-blue-700 px-3 py-1 rounded-xl hover:bg-blue-300 hover:text-blue-900 ring-2 ring-blue-900 transition-colors ease-in-out duration-200"
                  >
                    Watch Later
                  </button>
                )}
                {favourties.some((mov) => mov.id === movie.id) ? (
                  <button className=" flex-1 bg-green-700 ring-2 ring-green-900 px-3 py-1 rounded-xl">
                    Favourited
                  </button>
                ) : (
                  <button
                    onClick={() => updateFavs(movie)}
                    className="flex-1 bg-blue-700 px-3 py-1 rounded-xl hover:bg-blue-300 hover:text-blue-900 ring-2 ring-blue-900 transition-colors ease-in-out duration-200"
                  >
                    Add to Favourties
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CLickedMovieBox;
