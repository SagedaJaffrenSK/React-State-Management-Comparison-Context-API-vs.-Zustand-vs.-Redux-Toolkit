import { useCartContext } from '../context/CartContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSummary() {
  const { state } = useCartContext();
  const renders = useRenderCount();
  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="summary" data-testid="cart-summary">
      Subtotal: ${total.toFixed(2)} <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
