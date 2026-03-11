import { Routes, Route } from 'react-router'  // ← 'react-router', not 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;