import { useState, useEffect } from "react";
const RenderFavourtieMovies = ({ movies }) => {
  const [showAll, setShowAll] = useState(false);

  const updateShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <div className="flex flex-col ">
      <h2 className="mx-auto text-xl font-semibold text-blue-300">
        Favourite Movies
      </h2>
      {movies && !showAll && (
        <div className="">
          <div className="flex gap-5">
            {movies.slice(0, 2).map((m) => (
              <div key={m.id} className="mt-3">
                <img
                  src={`https://image.tmdb.org/t/p/w154${m.poster_path}`}
                  alt={m.title}
                  className="mb-2"
                />
                <h2 className=" text-blue-100">{m.title}</h2>
                <h3 className="text-blue-100">{m.release_date}</h3>
              </div>
            ))}
          </div>
          <button
            onClick={updateShowAll}
            className=" mt-6 bg-blue-700 px-10  py-1 rounded-lg hover:bg-blue-300 hover:text-blue-900 ring-2 ring-blue-900 transition-colors ease-in-out duration-200 "
          >
            View All
          </button>
        </div>
      )}
      {movies && showAll && (
        <div>
          <div className="grid grid-cols-2 gap-5">
            {movies.map((m) => (
              <div key={m.id} className="mt-3 ">
                <img
                  src={`https://image.tmdb.org/t/p/w154${m.poster_path}`}
                  alt={m.title}
                  className="mb-2"
                />
                <h2 className="text-blue-100">{m.title}</h2>
                <h3 className="text-blue-100">{m.release_date}</h3>
              </div>
            ))}
          </div>
          <button
            onClick={updateShowAll}
            className="mt-6 bg-blue-700 px-10  py-1 rounded-lg hover:bg-blue-300 hover:text-blue-900 ring-2 ring-blue-900 transition-colors ease-in-out duration-200 "
          >
            Hide
          </button>
        </div>
      )}
    </div>
  );
};

export default RenderFavourtieMovies;
