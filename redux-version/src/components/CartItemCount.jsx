import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../store/cartSlice.js';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItemCount() {
  const count = useSelector((state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const dispatch = useDispatch();
  const renders = useRenderCount();
  return (
    <button className="cart-btn" onClick={() => dispatch(toggleCart())} data-testid="cart-toggle">
      🛒 Cart <span className="badge">{count}</span>{' '}
      <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
