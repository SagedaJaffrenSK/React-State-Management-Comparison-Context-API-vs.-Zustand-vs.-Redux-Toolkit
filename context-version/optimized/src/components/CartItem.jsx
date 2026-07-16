import { useCartContext } from '../context/CartContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItem({ item }) {
  const { dispatch } = useCartContext();
  const renders = useRenderCount();

  return (
    <div className="sidebar-item" data-testid={`cart-item-${item.productId}`}>
      <span>{item.name} x{item.quantity}</span>
      <span>
        <button onClick={() => dispatch({ type: 'updateQty', payload: { id: item.productId, qty: item.quantity - 1 } })}>-</button>{' '}
        <button onClick={() => dispatch({ type: 'updateQty', payload: { id: item.productId, qty: item.quantity + 1 } })}>+</button>{' '}
        <button onClick={() => dispatch({ type: 'remove', payload: item.productId })}>x</button>
      </span>
      <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
