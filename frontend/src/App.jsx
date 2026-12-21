import {Routes, Route} from 'react-router-dom';

import Landing from './pages/public/Landing'
import Login from './pages/public/Login'
import Signup from './pages/public/Signup'

import './App.css';

function App() {
  return (
    <Routes>
      <Route path = "/" element={<Landing/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;
