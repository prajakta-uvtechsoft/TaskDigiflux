import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAppDispatch } from '../store/hooks';
import { login, loginAsGuest } from '../store/slices/userSlice';
import { setStoredUsername, setStoredGuest } from '../storage/authStorage';

type Props = {
  onSuccess: () => void;
};

export function LoginScreen({ onSuccess }: Props) {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [touched, setTouched] = useState(false);

  const handleLogin = useCallback(async () => {
    setTouched(true);
    const u = username.trim();
    const p = password.trim();
    const errUser = !u ? 'Username is required' : '';
    const errPass = !p ? 'Password is required' : '';
    setUsernameError(errUser);
    setPasswordError(errPass);
    if (errUser || errPass) return;
    dispatch(login(u));
    await setStoredUsername(u);
    onSuccess();
  }, [username, password, dispatch, onSuccess]);

  const clearUsernameError = useCallback(() => {
    if (usernameError) setUsernameError('');
  }, [usernameError]);
  const clearPasswordError = useCallback(() => {
    if (passwordError) setPasswordError('');
  }, [passwordError]);

  const handleGuestLogin = useCallback(async () => {
    dispatch(loginAsGuest());
    await setStoredGuest();
    onSuccess();
  }, [dispatch, onSuccess]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <Animated.View entering={FadeInDown.duration(400)} style={styles.form}>
            <Text style={[styles.title, { color: colors.text }]}>Welcome</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Sign in to continue
            </Text>
            <Input
              label="Username"
              value={username}
              onChangeText={(t) => { setUsername(t); clearUsernameError(); }}
              placeholder="Enter your username"
              autoCapitalize="none"
              error={touched ? usernameError : undefined}
              containerStyle={styles.inputWrap}
            />
            <Input
              label="Password"
              value={password}
              onChangeText={(t) => { setPassword(t); clearPasswordError(); }}
              placeholder="Enter your password"
              secureTextEntry
              error={touched ? passwordError : undefined}
              containerStyle={styles.inputWrap}
            />
            <Button title="Sign In" onPress={handleLogin} style={styles.btn} />
            <TouchableOpacity onPress={handleGuestLogin} style={styles.guestWrap}>
              <Text style={[styles.guestText, { color: colors.primary }]}>Guest login</Text>
            </TouchableOpacity>
          </Animated.View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboard: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  form: { width: '100%', maxWidth: 400, alignSelf: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 15, marginBottom: 28 },
  inputWrap: { marginBottom: 20 },
  btn: { marginTop: 8 },
  guestWrap: { marginTop: 16, paddingVertical: 8, alignItems: 'center' },
  guestText: { fontSize: 16, fontWeight: '600' },
});
