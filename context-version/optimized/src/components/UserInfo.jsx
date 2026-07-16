import { useUserContext } from '../context/UserContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function UserInfo() {
  const { user } = useUserContext(); // only subscribes to UserContext
  const renders = useRenderCount();
  return (
    <span data-testid="user-info">
      👤 {user.name} <small className="render-count" data-testid="render-count">({renders})</small>
    </span>
  );
}
