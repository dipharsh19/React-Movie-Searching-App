import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import "./App.css";

const API_BASE_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const App = () => {
  const [searchTerm, setSearchTerm] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchMovies = async (query) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}?apikey=${API_KEY}&s=${query}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setErrorMessage("");
      } else {
        setMovies([]);
        setErrorMessage(data.Error);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setErrorMessage("Something went wrong. Try again later.");
    }
  };

  useEffect(() => {
    fetchMovies(searchTerm);
  }, []);

  return (
    <main className="app">
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>
            Find <span style={{ color: "#e50914" }}>Movies</span> You’ll Love
          </h1>

          {/* Netflix-like search bar inside hero */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="🔍 Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchMovies(searchTerm)}
            />
            <button onClick={() => fetchMovies(searchTerm)}>Search</button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="all-movies">
        <h2>Results</h2>
        {errorMessage ? (
          <p style={{ color: "red" }}>{errorMessage}</p>
        ) : (
          <ul>
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default App;
