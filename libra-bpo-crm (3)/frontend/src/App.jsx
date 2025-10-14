import React from 'react';
import Navbar from './components/Navbar';
import ClientList from './components/ClientList';
import AddClient from './components/AddClient';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ClientList />} />
          <Route path="/add" element={<AddClient />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;