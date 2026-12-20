import { createContext , useState , useContext , useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);


export const MovieProvider = ({ children })=>{
const [favorites , setFavorite] = useState([])

useEffect(()=>{
    const storedfavs =  localStorage.getItem("favorites")
    if(storedfavs) setFavorite(JSON.parse(storedfavs))
},[])

useEffect(()=>{
    localStorage.setItem("favorites" , JSON.stringify(favorites))
},[favorites])

    const addToCard = (movie)=> {
        setFavorite(prev => [...prev , movie])
    };

    const removeFromCard = (movieId)=> {
        setFavorite(prev => prev.filter(item=> item.id !== movieId))
    };

        const isFavorite = (movieId)=> {
        return favorites.some(movie => movie.id === movieId)
    };

const value = {
    favorites,
    addToCard,
    removeFromCard,
    isFavorite
}
    return (
        <MovieContext.Provider value={value}>
            { children }
        </MovieContext.Provider>
    )
}
