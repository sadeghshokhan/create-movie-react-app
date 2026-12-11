import React from 'react'

function MovieCard({movie}) {

    function onFavoriteClick(){


    }


  return (
    <div className='movie-card'>
        <div className='movie-poster'>
            <img src={movie.url} alt="poster film" />
            <div className='movie-overlay'>
                <button className='favorite-btn' onClick={onFavoriteClick}></button>
            </div>
        </div>
        <div className='movie-info'>
            <h3>{movie.title}</h3>
            <p>{movie.release-date}</p>
        </div>
    </div>
  )
}

export default MovieCard