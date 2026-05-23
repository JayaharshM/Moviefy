import MovieCard from "../components/MovieCards";
import { useState, useEffect } from "react";
<<<<<<< HEAD
import "../css/Home.css";
=======
import "../css/home.css";
>>>>>>> f2e7fd9d696a543d17bebd63c58f2d9bcf12e353
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("API KEY error!");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async(e) => {
    e.preventDefault()
    if(!searchQuery.trim()) return
    if(loading) return

    setLoading(true)
    try{
        const searchResults = await searchMovies(searchQuery);
        setMovies(searchResults)
        setError(null)
    }catch{
        setError("Failed")
    }finally{
        setLoading(false)
    }
  }

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {loading ? <div className="loading">Loading...</div>:
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>}
    </div>
  );
}

export default Home;
