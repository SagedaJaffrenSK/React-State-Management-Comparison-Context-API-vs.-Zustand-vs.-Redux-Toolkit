import { useAppStore } from '../store/useAppStore.js';
import { useRenderCount } from '../useRenderCount.js';

export default function CartItem({ item }) {
  const updateQuantity = useAppStore((state) => state.updateQuantity);
  const removeFromCart = useAppStore((state) => state.removeFromCart);
  const renders = useRenderCount();

  return (
    <div className="sidebar-item" data-testid={`cart-item-${item.productId}`}>
      <span>{item.name} x{item.quantity}</span>
      <span>
        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>-</button>{' '}
        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>{' '}
        <button onClick={() => removeFromCart(item.productId)}>x</button>
      </span>
      <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
