import data from "../data.js";
import { useState } from "react";
import Movie from './Movie.jsx'

const MovieList = () => {
  const [movies, setMovies] = useState(data);

  return (
    <section>
      {movies.map((b, index) => (
        <Movie key={index} title={b.title} author={b.author} />
      ))}
    </section>
  );
};

export default MovieList;
