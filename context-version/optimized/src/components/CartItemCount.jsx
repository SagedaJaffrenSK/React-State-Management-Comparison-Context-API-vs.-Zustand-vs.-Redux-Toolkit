import { useCartContext } from '../context/CartContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItemCount() {
  const { state, dispatch } = useCartContext(); // only subscribes to CartContext
  const renders = useRenderCount();
  const count = state.items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <button className="cart-btn" onClick={() => dispatch({ type: 'toggle' })} data-testid="cart-toggle">
      🛒 Cart <span className="badge">{count}</span>{' '}
      <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
