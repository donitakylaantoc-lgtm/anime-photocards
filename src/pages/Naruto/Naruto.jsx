import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../../components/ItemCard.jsx';

export default function Naruto() {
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
        const res = await fetch('https://dattebayo-api.onrender.com/characters?limit=30', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Failed to load Naruto characters.');
        const data = await res.json();
        setCharacters(Array.isArray(data.characters) ? data.characters : []);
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
          <h1>Naruto</h1>
          <p>Character photocards fetched from dattebayo-api.onrender.com</p>
        </div>

        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search Naruto character..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/" className="btn btn-outline">
            ← Home
          </Link>
        </div>
      </div>

      {loading && <div className="status-box">Loading Naruto photocards...</div>}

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
              image={char.images && char.images[0]}
              subtitle={char.personal?.affiliation?.[0] || 'Naruto'}
            />
          ))}
        </div>
      )}
    </section>
  );
}
