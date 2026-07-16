import Header from './components/Header.jsx';
import ProductListPage from './components/ProductListPage.jsx';
import CartSidebar from './components/CartSidebar.jsx';

export default function App() {
  return (
    <div className="app" data-theme-root>
      <Header />
      <ProductListPage />
      <CartSidebar />
    </div>
  );
}
