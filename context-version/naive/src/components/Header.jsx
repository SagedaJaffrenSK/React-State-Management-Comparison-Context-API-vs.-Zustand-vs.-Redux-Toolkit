import { useAppContext } from '../context/AppContext.jsx';
import UserInfo from './UserInfo.jsx';
import CartItemCount from './CartItemCount.jsx';
import ThemeSwitcher from './ThemeSwitcher.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function Header() {
  useAppContext(); // subscribes to the whole context -> re-renders on any state change
  const renders = useRenderCount();
  return (
    <header className="header">
      <h1>ShopCart <small className="render-count" data-testid="render-count">({renders})</small></h1>
      <div className="header-right">
        <UserInfo />
        <CartItemCount />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
