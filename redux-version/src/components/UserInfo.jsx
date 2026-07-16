import { useSelector } from 'react-redux';
import { useRenderCount } from '../useRenderCount.js';

export default function UserInfo() {
  const name = useSelector((state) => state.user.name); // primitive selector -> ref-equality check works fine
  const renders = useRenderCount();
  return (
    <span data-testid="user-info">
      👤 {name} <small className="render-count" data-testid="render-count">({renders})</small>
    </span>
  );
}
