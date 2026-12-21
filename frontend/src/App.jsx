import {Routes, Route} from 'react-router-dom';

import Landing from './pages/public/Landing'
import Login from './pages/public/Login'
import './App.css';

function App() {
  return (
    <Routes>
      <Route path = "/" element={<Landing/>} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
