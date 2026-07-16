import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../store/cartSlice.js';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function CartSidebar() {
  const items = useSelector((state) => state.cart.items);
  const isOpen = useSelector((state) => state.cart.isOpen);
  const dispatch = useDispatch();
  const renders = useRenderCount();

  return (
    <>
      {isOpen && <div className="overlay" onClick={() => dispatch(toggleCart())} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} data-testid="cart-sidebar">
        <h2>Your Cart <small className="render-count" data-testid="render-count">({renders})</small></h2>
        {items.length === 0 && <p>Your cart is empty.</p>}
        {items.map(item => <CartItem key={item.productId} item={item} />)}
        <CartSummary />
      </aside>
    </>
  );
}
