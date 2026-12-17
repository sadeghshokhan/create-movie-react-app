import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard'
import '../css/Home.css';
import { getPopularMovies } from '../util/api';

function Home() {
    const [searchQuery, setSearchQuery] = useState("");

const movie = [...getPopularMovies()]


    function handlesearch(e) {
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
                    movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    )
}

export default Home