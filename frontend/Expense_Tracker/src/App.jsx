import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import './App.css'
import Dashboard from './pages/DashBoard'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import LandingPage from './pages/LandingPage';
import Transactions from './pages/Transactions';
import { AuthProvider } from './context/AuthContext'; 
import ProtectedRoute from './components/ProtectedRoute';

function App() { 

  return (
    <AuthProvider>
     <Router>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route element = {<ProtectedRoute/>}>
          <Route path= '/dashboard' element= {<Dashboard/>}/> 
          <Route path= '/transactions' element= {<Transactions/>}/> 
        </Route>
         
      </Routes>
     </Router>
    </AuthProvider>
  )
}

export default App
