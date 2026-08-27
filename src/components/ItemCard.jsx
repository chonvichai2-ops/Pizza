import { useState } from 'react';

const emojiFor = (category = '') => {
  const c = category.toLowerCase();
  if (c.includes('classic') || c.includes('meat') || c.includes('signature') || c.includes('veggie') || c.includes('pizza')) return '🍕';
  if (c.includes('side')) return '🥖';
  if (c.includes('dessert')) return '🍰';
  if (c.includes('drink')) return '🥤';
  if (c.includes('delivery')) return '🛵';
  if (c.includes('event') || c.includes('party')) return '🎉';
  if (c.includes('class')) return '👨‍🍳';
  if (c.includes('takeaway')) return '🥡';
  if (c.includes('restaurant')) return '🍽️';
  return '✨';
};

/**
 * Card used to display a service or product item on public pages.
 * Falls back to a styled emoji placeholder when no image is available
 * or the image fails to load (e.g. offline).
 */
export default function ItemCard({ item, type = 'product' }) {
  const [imgOk, setImgOk] = useState(Boolean(item.image));

  return (
    <article className="item-card">
      <div className="item-media">
        {imgOk ? (
          <img src={item.image} alt={item.name} loading="lazy" onError={() => setImgOk(false)} />
        ) : (
          <div className="item-emoji">{emojiFor(item.category)}</div>
        )}
        <span className="item-badge">{item.category}</span>
        {type === 'product' && !item.inStock && (
          <span className="item-stock">Out of stock</span>
        )}
      </div>
      <div className="item-body">
        <div className="item-title-row">
          <h3>{item.name}</h3>
          <span className="item-price">
            {Number(item.price) > 0 ? `$${Number(item.price).toFixed(2)}` : 'Free'}
          </span>
        </div>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
