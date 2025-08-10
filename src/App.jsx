
import './App.css'
import { Routes,Route } from 'react-router-dom'
import RegistrationPage from './pages/Registration'
import LoginPage from './pages/Login'
import HomePage from './pages/Home'
function App() {


  return( 
  <>
  <Routes>
    <Route path='/' element={<RegistrationPage/>}/>
    <Route path='/login' element={<LoginPage/>}/>
    <Route path='/home' element={<HomePage/>}/>
  </Routes>
  </>
  )
  
}

export default App
