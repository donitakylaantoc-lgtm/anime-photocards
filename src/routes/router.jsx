import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import DragonBall from '../pages/DragonBall/DragonBall.jsx';
import Naruto from '../pages/Naruto/Naruto.jsx';
import OnePiece from '../pages/OnePiece/OnePiece.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dragon-ball" element={<DragonBall />} />
      <Route path="/naruto" element={<Naruto />} />
      <Route path="/one-piece" element={<OnePiece />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
