import { useAppStore } from '../store/useAppStore.js';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSummary() {
  const total = useAppStore((state) => state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0));
  const renders = useRenderCount();

  return (
    <div className="summary" data-testid="cart-summary">
      Subtotal: ${total.toFixed(2)} <small className="render-count" data-testid="render-count">({renders})</small>
    </div>
  );
}
