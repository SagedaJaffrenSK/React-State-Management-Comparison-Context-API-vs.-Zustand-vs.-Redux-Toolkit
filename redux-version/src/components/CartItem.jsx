import { useDispatch } from 'react-redux';
import { updateItemQuantity, removeItemFromCart } from '../store/cartSlice.js';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const renders = useRenderCount();

  return (
    <div className="sidebar-item" data-testid={`cart-item-${item.productId}`}>
      <span>{item.name} x{item.quantity}</span>
      <span>
        <button onClick={() => dispatch(updateItemQuantity({ id: item.productId, qty: item.quantity - 1 }))}>-</button>{' '}
        <button onClick={() => dispatch(updateItemQuantity({ id: item.productId, qty: item.quantity + 1 }))}>+</button>{' '}
        <button onClick={() => dispatch(removeItemFromCart(item.productId))}>x</button>
      </span>
      <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
