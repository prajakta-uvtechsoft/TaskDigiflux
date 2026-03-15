import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../theme/ThemeContext';
import { useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/userSlice';
import { clearStoredAuth } from '../storage/authStorage';
import { useAppDispatch } from '../store/hooks';

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { colors, isDark, toggleTheme } = useTheme();
  const dispatch = useAppDispatch();
  const username = useAppSelector((s) => s.user.username);

  const handleLogout = async () => {
    props.navigation.closeDrawer();
    await clearStoredAuth();
    dispatch(logout());
  };

  const handleTheme = () => {
    toggleTheme();
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.container, { backgroundColor: colors.surface }]}
    >
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {(username || 'U').charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.nameWrap}>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {username || 'User'}
            </Text>
            <Text style={[styles.nameSub, { color: colors.textSecondary }]} numberOfLines={1}>
              View your profile
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.spacer} />
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <TouchableOpacity
          onPress={handleTheme}
          style={[styles.drawerItem, { backgroundColor: colors.surface }]}
          activeOpacity={0.7}
        >
          <Icon
            name={isDark ? 'sunny' : 'moon'}
            size={22}
            color={colors.text}
          />
          <Text style={[styles.drawerItemText, { color: colors.text }]}>
            {isDark ? 'Light theme' : 'Dark theme'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleLogout}
          style={[styles.drawerItem, styles.logoutItem, { backgroundColor: colors.surface }]}
          activeOpacity={0.7}
        >
          <Icon name="log-out-outline" size={22} color={colors.error} />
          <Text style={[styles.drawerItemText, { color: colors.error }]}>
            Log out
          </Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: '#fff' },
  nameWrap: { flex: 1, minWidth: 0 },
  name: { fontSize: 17, fontWeight: '700' },
  nameSub: { fontSize: 12, marginTop: 2 },
  spacer: { flex: 1 },
  footer: {
    borderTopWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 14,
  },
  drawerItemText: { fontSize: 16, fontWeight: '600' },
  logoutItem: { marginTop: 4 },
});
