import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home/Home';
import AttemptPage from './pages/AttemptPage/AttemptPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/attempt/:id" element={<AttemptPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;