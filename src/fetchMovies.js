import axios from "axios";

const fetchMovies = async ({ movieName }) => {
  if (movieName && movieName.length >= 2) {
    const baseURl =
      "https://api.themoviedb.org/3/search/movie?api_key=60a8b637178fd324ff9d8f437a45c570&query=";
    const fetchedData = await axios.get(`${baseURl}${movieName}`);
    const movieData = fetchedData.data.results;

    // const movieTitles = movieData.filter((movie) => {
    //   return movie.original_title
    //     .toLowerCase()
    //     .includes(movieName.toLowerCase());
    // });
    let popularMovies = movieData.sort((a, b) => b.popularity - a.popularity);
    if (popularMovies.length > 5) {
      popularMovies = popularMovies.slice(0, 5);
    }
    return popularMovies;
  }
};

export default fetchMovies;
