import { useCallback, useEffect, useState } from 'react';

export const THEME_KEY = 'sa-portfolio-theme';

export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.body.classList.contains('theme-dark') ? 'dark' : 'light',
  );

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
