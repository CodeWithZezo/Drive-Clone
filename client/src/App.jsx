import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Userform from './components/Userform';
import Login from './components/Login';
import Home from './components/Home';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Userform />} />
      </Routes>
    </Router>
  );
};

export default App;
  