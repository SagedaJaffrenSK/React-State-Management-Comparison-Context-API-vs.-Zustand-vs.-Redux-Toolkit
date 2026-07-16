import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore.js';
import { useRenderCount } from '../useRenderCount.js';

export default function ThemeSwitcher() {
  const theme = useAppStore((state) => state.ui.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const renders = useRenderCount();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <button className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} data-testid="theme-switcher">
      {theme === 'dark' ? '🌙' : '☀️'} <small className="render-count" data-testid="render-count">({renders})</small>
    </button>
  );
}
