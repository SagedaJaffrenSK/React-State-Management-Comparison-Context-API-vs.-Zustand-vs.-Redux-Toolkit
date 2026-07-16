import { PRODUCTS } from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function ProductListPage() {
  const renders = useRenderCount();
  return (
    <main>
      <small className="render-count" style={{ paddingLeft: '1.5rem' }} data-testid="render-count">
        ProductListPage renders: ({renders})
      </small>
      <div className="grid">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  );
}
