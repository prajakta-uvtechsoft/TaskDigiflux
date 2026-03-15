import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../theme/ThemeContext';
import { useAppSelector } from '../store/hooks';
import { CustomHeader } from '../components/CustomHeader';

type Props = {
  openDrawer: () => void;
};

const MENU_ITEMS = [
  { icon: 'person-outline' as const, label: 'Account', sub: 'Manage your account' },
  { icon: 'notifications-outline' as const, label: 'Notifications', sub: 'Alerts & preferences' },
  { icon: 'shield-checkmark-outline' as const, label: 'Privacy', sub: 'Data and security' },
];

export function ProfileScreen({ openDrawer }: Props) {
  const { colors } = useTheme();
  const username = useAppSelector((s) => s.user.username);
  const [focusKey, setFocusKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setFocusKey((k) => k + 1);
    }, []),
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader title="Profile" onMenuPress={openDrawer} titlePosition="left" />
      <ScrollView
        key={focusKey}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
      <Animated.View entering={FadeIn.duration(300)} style={styles.top}>
        <View style={[styles.avatarWrap, { backgroundColor: colors.surface }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {(username || 'U').charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{username || 'User'}</Text>
        <Text style={[styles.memberLabel, { color: colors.textSecondary }]}>
          Member
        </Text>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(100).duration(320)} style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          Settings
        </Text>
        {MENU_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={item.label}
            style={[styles.menuRow, { backgroundColor: colors.surface }]}
            activeOpacity={0.7}
          >
            <Icon name={item.icon} size={22} color={colors.primary} />
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
              <Text style={[styles.menuSub, { color: colors.textSecondary }]}>{item.sub}</Text>
            </View>
            <Icon name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(180).duration(320)} style={styles.hintWrap}>
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          Open menu for theme and sign out
        </Text>
      </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  top: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  avatarWrap: {
    padding: 4,
    borderRadius: 50,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 36, fontWeight: '700', color: '#fff' },
  name: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  memberLabel: { fontSize: 14 },
  section: { paddingHorizontal: 24, marginTop: 8 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 10,
    gap: 14,
  },
  menuTextWrap: { flex: 1 },
  menuLabel: { fontSize: 16, fontWeight: '600' },
  menuSub: { fontSize: 13, marginTop: 2 },
  hintWrap: { paddingHorizontal: 24, paddingTop: 24, alignItems: 'center' },
  hint: { fontSize: 13 },
});
