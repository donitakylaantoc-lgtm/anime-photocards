import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../../components/ItemCard.jsx';

export default function DragonBall() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCharacters() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('https://dragonball-api.com/api/characters?limit=30', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Failed to load Dragon Ball characters.');
        const data = await res.json();
        setCharacters(Array.isArray(data.items) ? data.items : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while fetching data.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
    return () => controller.abort();
  }, []);

  const filtered = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="page-header">
        <div className="page-title">
          <h1>Dragon Ball</h1>
          <p>Character photocards fetched from dragonball-api.com</p>
        </div>

        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search Dragon Ball character..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/" className="btn btn-outline">
            ← Home
          </Link>
        </div>
      </div>

      {loading && <div className="status-box">Loading Dragon Ball photocards...</div>}

      {error && <div className="status-box error">Error: {error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="status-box">No characters matched "{search}".</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="photocard-grid">
          {filtered.map((char) => (
            <ItemCard
              key={char.id}
              name={char.name}
              image={char.image}
              subtitle={char.race || 'Dragon Ball'}
              imageFit="contain"
            />
          ))}
        </div>
      )}
    </section>
  );
}
