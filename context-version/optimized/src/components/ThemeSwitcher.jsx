import { useEffect } from 'react';
import { useUIContext } from '../context/UIContext.jsx';
import { useRenderCount } from '../useRenderCount.js';

export default function ThemeSwitcher() {
  const { state, dispatch } = useUIContext(); // only subscribes to UIContext
  const renders = useRenderCount();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <button
      className="theme-btn"
      onClick={() => dispatch({ type: 'setTheme', payload: state.theme === 'dark' ? 'light' : 'dark' })}
      data-testid="theme-switcher"
    >
      {state.theme === 'dark' ? '🌙' : '☀️'} <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
