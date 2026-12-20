import '../css/Favorites.css'
import { useMovieContext } from '../Context/MovieContext'
import MovieCard from '../components/MovieCard'


function Favorites() {

  const { favorites } = useMovieContext()

  if (favorites) {
    return (
      <div className='favorites'>
        <h2>your Favorites</h2>
        <div className='movie-grid'>
          {
            favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          }
        </div>
      </div>
    )
  }

  return (
    <div className='favorite-empty'><h2>favorite movie</h2></div>
  )
}

export default Favorites