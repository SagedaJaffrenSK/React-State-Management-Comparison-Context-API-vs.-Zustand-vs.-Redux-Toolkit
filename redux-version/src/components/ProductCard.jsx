import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../store/cartSlice.js';
import { useRenderCount } from '../useRenderCount.js';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const renders = useRenderCount();

  const handleAdd = () => {
    dispatch(addItemToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  return (
    <div className="card" data-testid={`product-${product.id}`}>
      <span className="emoji">{product.emoji}</span>
      <strong>{product.name}</strong>
      <span className="price">${product.price.toFixed(2)}</span>
      <button className={added ? 'added' : ''} onClick={handleAdd}>
        {added ? '✓ Added' : 'Add to Cart'}
      </button>
      <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
