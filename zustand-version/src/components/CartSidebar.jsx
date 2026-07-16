import { useAppStore } from '../store/useAppStore.js';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSidebar() {
  const items = useAppStore((state) => state.cart.items);
  const isOpen = useAppStore((state) => state.cart.isOpen);
  const toggleCart = useAppStore((state) => state.toggleCart);
  const renders = useRenderCount();

  return (
    <>
      {isOpen && <div className="overlay" onClick={toggleCart} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} data-testid="cart-sidebar">
        <h2>Your Cart <small className="render-count" data-testid="render-count">({renders})</small></h2>
        {items.length === 0 && <p>Your cart is empty.</p>}
        {items.map(item => <CartItem key={item.productId} item={item} />)}
        <CartSummary />
      </aside>
    </>
  );
}
