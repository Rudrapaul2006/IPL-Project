import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import MatchDetails from './components/MatchDetails'
import NavBar from './components/NavBar'
import PointTable from './components/PointTable'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<NavBar />} >
          <Route path='/' element={<Home/>} />
          <Route path='/pointTable/:seriesId' element={<PointTable/>} />
      </Route>
      <Route path='/matchdetails/:id' element={<MatchDetails />} />
      <Route />
    </Routes>
  )
}

export default App


