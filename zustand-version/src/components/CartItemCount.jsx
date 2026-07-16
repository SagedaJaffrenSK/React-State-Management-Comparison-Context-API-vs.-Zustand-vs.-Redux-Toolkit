import { useAppStore } from '../store/useAppStore.js';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItemCount() {
  const count = useAppStore((state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const toggleCart = useAppStore((state) => state.toggleCart);
  const renders = useRenderCount();
  return (
    <button className="cart-btn" onClick={toggleCart} data-testid="cart-toggle">
      🛒 Cart <span className="badge">{count}</span>{' '}
      <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
