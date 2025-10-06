import React, { useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { SiThemoviedatabase } from "react-icons/si";

const Home = () => {
  const [movieData, setMovieData] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const getMovieData = async () => {
    if (!inputValue) return;
    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=38949513&s=${inputValue}`
      );
      setMovieData(data.Search || []);
      setHasSearched(true);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovieData([]);
      setHasSearched(false);
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = () => {
    getMovieData();
  };

  return (
    <div className="flex flex-col items-center px-4 min-h-screen py-10 bg-gradient-to-br from-gray-900 via-black to-gray-950">
      <div className="w-full relative text-center py-6">
        <NavLink
          to="/"
          className="sm:hidden block mx-auto mb-4"
          aria-label="Home"
        >
          <SiThemoviedatabase className="text-red-500 text-6xl" />
        </NavLink>

        <NavLink
          to="/"
          className="hidden sm:flex items-center absolute left-6 md:left-8 lg:left-12 top-1/2 -translate-y-1/2"
          aria-label="Home"
        >
          <SiThemoviedatabase className="text-red-500 text-7xl md:text-8xl drop-shadow-lg" />
        </NavLink>

        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif tracking-tight">
            Search. Discover. Enjoy.
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-2">
            Explore ratings, plots, and reviews of your favorite movies and
            hidden gems.
          </p>
        </div>
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-3 mt-10 w-full max-w-lg">
        <input
          type="search"
          placeholder="🔍 Search your favourite movie..."
          value={inputValue}
          onChange={handleInputChange}
          className="flex-1 rounded-xl h-12 px-4 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-700 shadow-sm"
        />
        <button
          className="px-6 h-12 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer transition transform hover:scale-105 shadow-md"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* Movie grid */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {movieData.length > 0 ? (
          movieData.map((movie) => (
            <NavLink
              key={movie.imdbID}
              to={`/single/${movie.imdbID}`}
              className="group"
            >
              <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transform group-hover:scale-105 transition duration-300">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/300x400?text=No+Image"
                  }
                  alt={movie.Title}
                  className="h-64 w-full object-cover group-hover:opacity-90 transition"
                />
                <div className="p-3">
                  <p
                    className="text-white text-base font-semibold truncate group-hover:text-red-400 transition"
                    title={movie.Title}
                  >
                    {movie.Title}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">{movie.Year}</p>
                </div>
              </div>
            </NavLink>
          ))
        ) : (
          <>
            {hasSearched && (
              <p className="text-gray-400 text-center col-span-full mt-12 text-lg italic">
                No Movies Found 😢
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
