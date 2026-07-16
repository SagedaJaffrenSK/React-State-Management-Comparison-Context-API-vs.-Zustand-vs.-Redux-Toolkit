import { useAppContext } from '../context/AppContext.jsx';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSidebar() {
  const { state, dispatch } = useAppContext();
  const renders = useRenderCount();

  return (
    <>
      {state.cart.isOpen && <div className="overlay" onClick={() => dispatch({ type: 'cart/toggle' })} />}
      <aside className={`sidebar ${state.cart.isOpen ? 'open' : ''}`} data-testid="cart-sidebar">
        <h2>Your Cart <small className="render-count" data-testid="render-count">({renders})</small></h2>
        {state.cart.items.length === 0 && <p>Your cart is empty.</p>}
        {state.cart.items.map(item => <CartItem key={item.productId} item={item} />)}
        <CartSummary />
      </aside>
    </>
  );
}
