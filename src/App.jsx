import './css/App.css'
import NavBar from './components/NavBar'
import Favorites from './pages/Favorite'
import Home from './pages/Home'
import { Route , Router } from 'react-router-dom'

function App() {

  return (
    <div>
      <NavBar/>
      <main className='main-content'>
          <Router>
            <Route path='/' element={<Home/>}/>
            <Route path='/favorites' element={<Favorites/>}/>
          </Router>
      </main>
    </div>
  )
}

export default App
