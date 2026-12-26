import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router';
import CreatePost from './pages/CreatePost';
import Feed from './pages/Feed';


const App = () => {
  
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/feed">Feed</NavLink>
        <NavLink to="/create-post">New post</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/feed" replace />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/create-post" element={<CreatePost />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;