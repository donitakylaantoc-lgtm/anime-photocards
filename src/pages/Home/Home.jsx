import React from 'react';
import { Link } from 'react-router-dom';

const SERIES = [
  {
    name: 'Dragon Ball',
    path: '/dragon-ball',
    badgeClass: 'badge-db',
    apiName: 'Dragon Ball API',
    description: 'Browse iconic fighters like Goku, Vegeta, and Gohan styled as collectible photocards.',
  },
  {
    name: 'Naruto',
    path: '/naruto',
    badgeClass: 'badge-naruto',
    apiName: 'Dattebayo API',
    description: 'Explore ninjas from the Hidden Leaf Village and beyond with live API character images.',
  },
  {
    name: 'One Piece',
    path: '/one-piece',
    badgeClass: 'badge-op',
    apiName: 'Jikan API (MyAnimeList)',
    description: 'Collect photocards of the Straw Hat Pirates and famous characters from the Grand Line.',
  },
];

export default function Home() {
  return (
    <section>
      <div className="hero">
        <h1>Anime Character PhotoCards</h1>
        <p>
          Pick an anime series below to open its dedicated page and browse character photocards
          loaded live from free public APIs (no API key required).
        </p>
      </div>

      <div className="series-grid">
        {SERIES.map((item) => (
          <div className="series-card" key={item.path}>
            <div>
              <span className={`series-badge ${item.badgeClass}`}>{item.apiName}</span>
              <h2 style={{ marginTop: '0.85rem', marginBottom: '0.5rem' }}>{item.name}</h2>
              <p>{item.description}</p>
            </div>
            <Link to={item.path} className="btn">
              Open {item.name}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
