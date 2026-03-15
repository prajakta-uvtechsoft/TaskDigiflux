import React, { useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Button } from '../components/Button';
import { CustomHeader } from '../components/CustomHeader';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/userSlice';
import { clearStoredAuth } from '../storage/authStorage';

export function GuestProfileScreen() {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();

  const goToLogin = useCallback(async () => {
    dispatch(logout());
    await clearStoredAuth();
  }, [dispatch]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader title="Profile" titlePosition="left" />
      <Animated.View
        entering={FadeInDown.duration(320)}
        style={styles.content}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          Sign in to your account
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Create an account or sign in to access your profile and full features.
        </Text>
        <Button
          title="Sign in"
          onPress={goToLogin}
          style={styles.btn}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 15, marginBottom: 28 },
  btn: { marginBottom: 12 },
});
