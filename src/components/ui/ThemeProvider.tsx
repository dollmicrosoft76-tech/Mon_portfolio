import { useEffect, type PropsWithChildren } from 'react';
import { useThemeStore } from '../../store/theme.store';

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return children;
};
