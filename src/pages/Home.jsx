import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard'
import '../css/Home.css';
import { getPopularMovies, searchMovies } from '../util/api';

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movie, setMovie] = useState([]);
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setMovie(popularMovies)
            } catch (err) {
                console.log(err);

                setError("fail to load data from server")
            } finally {
                setLoading(false)
            }

        }
        loadPopularMovies()
    }, [])


     async function handlesearch(e) {
        e.preventDefault();
        if(!searchQuery.trim()) return ;
        if(loading) return;
        setLoading(true);

        try{
            const searchResult = await searchMovies(searchQuery);
            setMovie(searchResult)
            
        }catch(err){
            setError("Failed to search movies");
        }finally{
            setLoading(false)
        }

        setSearchQuery("")
    }
    return (
        <div className='home'>
            <form className='search-form' onSubmit={handlesearch}>
                <input onChange={(e) => setSearchQuery(e.target.value)} className='search-input' type="text" placeholder='searchBox type something' value={searchQuery} />
                <button className='search-button' type='submit'>search</button>
            </form>
            {error && <div className='error-message'>خطا داری گل داداشم</div>}
            {loading ? <div className='loading'>در حال بارگزاری اطلاعات لطفا صبور باشید</div> : <div className='movies-grid'>
                {movie.map((movie) => (
                    movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>}

        </div>
    )
}

export default Home