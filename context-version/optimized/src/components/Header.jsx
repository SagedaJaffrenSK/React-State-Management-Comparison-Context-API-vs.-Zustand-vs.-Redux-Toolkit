import UserInfo from './UserInfo.jsx';
import CartItemCount from './CartItemCount.jsx';
import ThemeSwitcher from './ThemeSwitcher.jsx';
import { useRenderCount } from '../useRenderCount.js';

// Header itself reads NO context slice -- it only composes children,
// so it re-renders far less than in the naive version.
export default function Header() {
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
