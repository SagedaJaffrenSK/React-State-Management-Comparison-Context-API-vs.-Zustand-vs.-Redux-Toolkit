import { useAppContext } from '../context/AppContext.jsx';
import { useRenderCount } from '../useRenderCount.js';
import { useEffect } from 'react';

export default function ThemeSwitcher() {
  const { state, dispatch } = useAppContext();
  const renders = useRenderCount();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.ui.theme);
  }, [state.ui.theme]);

  return (
    <button
      className="theme-btn"
      onClick={() => dispatch({ type: 'ui/setTheme', payload: state.ui.theme === 'dark' ? 'light' : 'dark' })}
      data-testid="theme-switcher"
    >
      {state.ui.theme === 'dark' ? '🌙' : '☀️'} <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
