import { useAppContext } from '../context/AppContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function UserInfo() {
  const { state } = useAppContext();
  const renders = useRenderCount();
  return (
    <span data-testid="user-info">
      👤 {state.user.name} <small className="render-count" data-testid="render-count">({renders})</small>
    </span>
  );
}
