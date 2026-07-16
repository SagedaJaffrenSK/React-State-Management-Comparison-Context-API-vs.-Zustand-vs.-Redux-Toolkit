import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from '../store/uiSlice.js';
import { useRenderCount } from '../useRenderCount.js';

export default function ThemeSwitcher() {
  const theme = useSelector((state) => state.ui.theme);
  const dispatch = useDispatch();
  const renders = useRenderCount();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <button className="theme-btn" onClick={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))} data-testid="theme-switcher">
      {theme === 'dark' ? '🌙' : '☀️'} <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
