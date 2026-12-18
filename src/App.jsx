import React from 'react';
import Navbar from './components/Navbar.jsx';
import AppRouter from './routes/router.jsx';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, width: '100%' }}>
        <AppRouter />
      </main>
      <footer className="footer">
        Anime PhotoCards Gallery • Web Systems & Technology 2 Final Exam
      </footer>
    </div>
  );
}
