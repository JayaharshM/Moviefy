import "../css/MovieCard.css"

function MovieCard({ movie }) {
  return (
    
      <div className="movie-card">
        <div className="movie-poster">
<<<<<<< HEAD
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
          <div className="movie-overlay">
            <button className="favorite-btn">♥︎</button>
          </div>
        </div>
=======
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}></img></div>
          <div className="movie-overlay">
            <button className="favorite-btn">♥︎</button>
          </div>
>>>>>>> f2e7fd9d696a543d17bebd63c58f2d9bcf12e353
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p>{movie.release_date?.split("-")[0]}</p>
        </div>
      </div>
    
  );
}

export default MovieCard;
