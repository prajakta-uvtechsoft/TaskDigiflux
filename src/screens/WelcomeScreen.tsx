import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../theme/ThemeContext';
import { Button } from '../components/Button';
import { useAppDispatch } from '../store/hooks';
import { loginAsGuest } from '../store/slices/userSlice';
import { setStoredGuest } from '../storage/authStorage';
import type { GuestStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<GuestStackParamList, 'Welcome'>;

export function WelcomeScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();

  const handleGuestLogin = async () => {
    dispatch(loginAsGuest());
    await setStoredGuest();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <Animated.View entering={FadeIn.duration(400)} style={styles.content}>
        <Animated.Text
          entering={FadeInUp.delay(200).springify()}
          style={[styles.title, { color: colors.text }]}
        >
          ShopEase
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.delay(350).springify()}
          style={[styles.subtitle, { color: colors.textSecondary }]}
        >
          Welcome. Sign in or continue as guest.
        </Animated.Text>
      </Animated.View>
      <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.footer}>
        <Button title="Get Started" onPress={() => navigation.navigate('Login')} />
        <TouchableOpacity onPress={handleGuestLogin} style={styles.guestWrap}>
          <Text style={[styles.guestText, { color: colors.primary }]}>Guest login</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  content: { alignItems: 'center', marginBottom: 48 },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16 },
  footer: { paddingBottom: 32 },
  guestWrap: { marginTop: 16, paddingVertical: 8, alignItems: 'flex-end', width: '100%' },
  guestText: { fontSize: 16, fontWeight: '600' },
});
