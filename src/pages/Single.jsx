import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import axios from "axios";
import { SiThemoviedatabase } from "react-icons/si";

const Single = () => {
  const { id } = useParams();
  const [singleMovie, setSingleMovie] = useState(null);

  const getSingleData = async () => {
    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=38949513&i=${id}`
      );
      setSingleMovie(data);
    } catch (error) {
      console.error("Error fetching movie:", error);
    }
  };

  useEffect(() => {
    getSingleData();
  }, [id]);

  // IMDb rating colors
  const getRatingColor = (rating) => {
    const num = parseFloat(rating);
    if (!num) return "bg-gray-600 text-white";
    if (num >= 8) return "bg-green-600 text-white";
    if (num >= 5) return "bg-yellow-400 text-black";
    return "bg-red-600 text-white";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 py-8 text-white min-h-screen">
      {/* Header Section */}
      <div className="relative text-center mb-12">
        <NavLink
          to="/"
          className="sm:hidden block mx-auto mb-4"
          aria-label="Home"
        >
          <SiThemoviedatabase className="text-red-500 text-6xl" />
        </NavLink>

        <NavLink
          to="/"
          className="hidden sm:flex items-center absolute left-6 md:left-10 lg:left-16 top-1/2 -translate-y-1/2"
          aria-label="Home"
        >
          <SiThemoviedatabase className="text-red-500 text-7xl md:text-8xl drop-shadow-lg hover:scale-105 transition-transform duration-300" />
        </NavLink>

        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif tracking-tight leading-snug">
            Search. Discover. Enjoy.
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Explore ratings, plots, and reviews of your favorite films and hidden gems.
          </p>
        </div>
      </div>

      {/* Movie Content */}
      {singleMovie ? (
        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Poster */}
          <div className="flex-shrink-0 w-full md:w-1/3">
            <img
              src={singleMovie.Poster}
              alt={singleMovie.Title}
              className="w-full rounded-2xl shadow-2xl border border-gray-800 object-cover hover:scale-[1.02] transition-transform duration-300"
            />
          </div>

          {/* Movie Info */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-lg">
              {singleMovie.Title}
            </h1>

            {/* Plot */}
            <p className="text-gray-300 text-lg leading-relaxed italic">
              {singleMovie.Plot}
            </p>

            {/* Ratings & details */}
            <div className="flex flex-wrap gap-4 mt-2">
              {/* IMDb rating */}
              <span
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold shadow-md text-sm ${getRatingColor(
                  singleMovie.imdbRating
                )}`}
              >
                ⭐ IMDb {singleMovie.imdbRating || "N/A"}
              </span>

              {/* Actors */}
              <div className="bg-gray-800/70 px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-700 shadow-sm">
                <p className="text-xs text-gray-400 uppercase tracking-wide">
                  Actors
                </p>
                <p className="text-sm font-medium">{singleMovie.Actors}</p>
              </div>

              {/* Awards */}
              <div className="bg-gray-800/70 px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-700 shadow-sm">
                <p className="text-xs text-gray-400 uppercase tracking-wide">
                  Awards
                </p>
                <p className="text-sm font-medium">{singleMovie.Awards}</p>
              </div>
            </div>

            {/* Extra Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 text-gray-300 text-base">
              <p>
                <span className="font-semibold text-white">Released:</span>{" "}
                {singleMovie.Released}
              </p>
              <p>
                <span className="font-semibold text-white">Genre:</span>{" "}
                {singleMovie.Genre}
              </p>
              <p>
                <span className="font-semibold text-white">Director:</span>{" "}
                {singleMovie.Director}
              </p>
              <p>
                <span className="font-semibold text-white">Language:</span>{" "}
                {singleMovie.Language}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-400 mt-24 text-xl animate-pulse">
          Loading movie details...
        </p>
      )}
    </div>
  );
};

export default Single;
