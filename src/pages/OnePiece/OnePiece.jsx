import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../../components/ItemCard.jsx';

export default function OnePiece() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCharacters() {
      try {
        setLoading(true);
        setError(null);

        const query = `
          query {
            Media(id: 21, type: ANIME) {
              characters(sort: FAVOURITES_DESC, perPage: 30) {
                edges {
                  role
                  node {
                    id
                    name {
                      full
                    }
                    image {
                      large
                    }
                  }
                }
              }
            }
          }
        `;

        const res = await fetch('https://graphql.anilist.co', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ query }),
        });

        if (!res.ok) throw new Error('Hindi maka-connect sa AniList API.');
        const result = await res.json();
        const edges = result?.data?.Media?.characters?.edges || [];

        if (isMounted) {
          setCharacters(edges);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'May problema sa pag-load ng One Piece characters.');
          setLoading(false);
        }
      }
    }

    fetchCharacters();
    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = characters.filter((item) =>
    item.node.name.full.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="page-header">
        <div className="page-title">
          <h1>One Piece</h1>
          <p>Character photocards fetched from AniList Public API</p>
        </div>

        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search One Piece character..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/" className="btn btn-outline">
            ← Home
          </Link>
        </div>
      </div>

      {loading && <div className="status-box">Loading One Piece photocards...</div>}

      {error && <div className="status-box error">Error: {error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="status-box">No characters matched "{search}".</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="photocard-grid">
          {filtered.map((item) => (
            <ItemCard
              key={item.node.id}
              name={item.node.name.full}
              image={item.node.image?.large}
              subtitle={item.role || 'One Piece'}
            />
          ))}
        </div>
      )}
    </section>
  );
}