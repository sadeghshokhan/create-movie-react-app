import '../css/MovieCard.css'
import { useMovieContext } from '../Context/MovieContext'

function MovieCard({ movie }) {

    const { isFavorite, removeFromCard, addToCard } = useMovieContext();
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.preventDefault();
        if (favorite) removeFromCard(movie.id);
        else addToCard(movie)
    }


    return (
        <div className='movie-card'>
            <div className='movie-poster'>
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="poster film" />
                <div className='movie-overlay'>
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}></button>
                </div>
            </div>
            <div className='movie-info'>
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0] || "unknown"}</p>
            </div>
        </div>
    )
}

export default MovieCard