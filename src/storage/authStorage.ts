import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_USERNAME = 'auth_username';
const KEY_IS_GUEST = 'auth_isGuest';

export type StoredAuth = { username: string | null; isGuest: boolean };

export async function getStoredAuth(): Promise<StoredAuth> {
  try {
    const [username, isGuestStr] = await Promise.all([
      AsyncStorage.getItem(KEY_USERNAME),
      AsyncStorage.getItem(KEY_IS_GUEST),
    ]);
    const isGuest = isGuestStr === 'true';
    return {
      username: username ?? null,
      isGuest,
    };
  } catch {
    return { username: null, isGuest: false };
  }
}

export async function setStoredUsername(username: string): Promise<void> {
  await Promise.all([
    AsyncStorage.setItem(KEY_USERNAME, username),
    AsyncStorage.setItem(KEY_IS_GUEST, 'false'),
  ]);
}

export async function setStoredGuest(): Promise<void> {
  await AsyncStorage.multiRemove([KEY_USERNAME]);
  await AsyncStorage.setItem(KEY_IS_GUEST, 'true');
}

export async function clearStoredAuth(): Promise<void> {
  await AsyncStorage.multiRemove([KEY_USERNAME, KEY_IS_GUEST]);
}
