import './App.css'

// src/App.jsx
import { BrowserRouter, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/animals/:animalId" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;