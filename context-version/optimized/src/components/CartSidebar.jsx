import { useCartContext } from '../context/CartContext.jsx';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSidebar() {
  const { state, dispatch } = useCartContext();
  const renders = useRenderCount();

  return (
    <>
      {state.isOpen && <div className="overlay" onClick={() => dispatch({ type: 'toggle' })} />}
      <aside className={`sidebar ${state.isOpen ? 'open' : ''}`} data-testid="cart-sidebar">
        <h2>Your Cart <small className="render-count" data-testid="render-count">({renders})</small></h2>
        {state.items.length === 0 && <p>Your cart is empty.</p>}
        {state.items.map(item => <CartItem key={item.productId} item={item} />)}
        <CartSummary />
      </aside>
    </>
  );
}
