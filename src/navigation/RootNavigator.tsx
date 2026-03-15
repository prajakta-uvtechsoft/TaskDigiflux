import React, { useMemo } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { useAppSelector } from '../store/hooks';
import { GuestRouter } from './GuestRouter';
import { MainTabs } from './MainTabs';
import { useTheme } from '../theme/ThemeContext';

export function RootNavigator() {
  const isAuth = useAppSelector((s) => s.user.isAuthenticated);
  const { colors, isDark } = useTheme();

  const navTheme = useMemo(
    () => ({
      ...DefaultTheme,
      dark: isDark,
      colors: {
        ...DefaultTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.primary,
      },
    }),
    [isDark, colors]
  );

  return (
    <NavigationContainer theme={navTheme}>
      {isAuth ? <MainTabs /> : <GuestRouter onLoginSuccess={() => {}} />}
    </NavigationContainer>
  );
}
