import { useState } from 'react';
import MovieCard from '../components/MovieCard'
import '../css/Home.css'

function Home() {
    const [searchQuery , setSearchQuery] = useState("");

    const movie = [
        {id: 1 , title: "Joan wick" , releaseData: 1998},
        {id: 2 , title: "Terminator" , releaseData: 2000},
        {id: 3 , title: "alien" , releaseData: 2010}
    ]

    function handlesearch(e){
        e.preventDefault();
        setSearchQuery("")
    }
  return (
    <div className='home'>
        <form className='search-form' onSubmit={handlesearch}>
            <input onChange={(e) => setSearchQuery(e.target.value)} className='search-input' type="text" placeholder='searchBox type something' value={searchQuery} />
            <button className='search-button' type='submit'>search</button>
        </form>
        <div className='movies-grid'>
            {movie.map((movie) => (
                movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard key={movie.id} movie={movie}/>
            ))}
        </div>
    </div>
  )
}

export default Home