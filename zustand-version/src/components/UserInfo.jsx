import { useAppStore } from '../store/useAppStore.js';
import { useRenderCount } from '../useRenderCount.js';

export default function UserInfo() {
  const name = useAppStore((state) => state.user.name); // selector: only re-renders if name changes
  const renders = useRenderCount();
  return (
    <span data-testid="user-info">
      👤 {name} <small className="render-count" data-testid="render-count">({renders})</small>
    </span>
  );
}
