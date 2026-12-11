import React from 'react'
import MovieCard from '../components/MovieCard'

function Home() {
    const movie = [
        {id: 1 , title: "Joan wick" , releaseData: 1998},
        {id: 2 , title: "Terminator" , releaseData: 2000},
        {id: 3 , title: "alien" , releaseData: 2010}

    ]
  return (
    <div className='home'>
        <div className='movies-grid'>
            {movie.map((movie) => (
                <MovieCard key={movie.id} movie={movie}/>
            ))}
        </div>
    </div>
  )
}

export default Home