import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import MatchDetails from './components/MatchDetails'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/matchdetails/:id' element={<MatchDetails/>} />
      <Route />
    </Routes>
  )
}

export default App


