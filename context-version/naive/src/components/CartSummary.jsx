import { useAppContext } from '../context/AppContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSummary() {
  const { state } = useAppContext();
  const renders = useRenderCount();
  const total = state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="summary" data-testid="cart-summary">
      Subtotal: ${total.toFixed(2)} <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
