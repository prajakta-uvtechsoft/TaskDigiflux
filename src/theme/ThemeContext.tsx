import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, darkTheme, lightTheme } from './colors';

type ThemeMode = 'light' | 'dark';

type ThemeContextType = {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const systemDark = systemScheme === 'dark';
  const [override, setOverride] = useState<ThemeMode | null>(null);
  const prevSystemRef = useRef(systemScheme);

  useEffect(() => {
    if (prevSystemRef.current !== systemScheme) {
      prevSystemRef.current = systemScheme;
      setOverride(null);
    }
  }, [systemScheme]);

  const isDark = override !== null ? override === 'dark' : systemDark;
  const colors = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);

  const toggleTheme = useCallback(() => {
    setOverride((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(
    () => ({ colors, isDark, toggleTheme }),
    [colors, isDark, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
