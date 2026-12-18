import React from 'react';

export default function ItemCard({ name, image, subtitle, imageFit = 'cover' }) {
  const fallbackImg = 'https://via.placeholder.com/300x400/181c26/9ca3af?text=No+Image';

  return (
    <article className="photocard">
      <div className="photocard-image-wrap">
        <img
          src={image || fallbackImg}
          alt={name}
          className={`photocard-image ${imageFit === 'contain' ? 'contain' : ''}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = fallbackImg;
          }}
        />
      </div>
      <div className="photocard-body">
        <h3 className="photocard-name">{name}</h3>
        {subtitle && <p className="photocard-sub">{subtitle}</p>}
      </div>
    </article>
  );
}
