import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../theme/ThemeContext';

type Props = {
  title?: string;
  onMenuPress?: () => void;
  onBackPress?: () => void;
  titlePosition?: 'center' | 'left';
};

export function CustomHeader({
  title,
  onMenuPress,
  onBackPress,
  titlePosition = 'center',
}: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const isLeft = titlePosition === 'left';

  return (
    <View
      style={[
        styles.wrap,
        {
          paddingTop: insets.top,
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
        },
      ]}
    >
      <View style={[styles.row, isLeft && styles.rowLeft]}>
        {onBackPress ? (
          <>
            <TouchableOpacity
              onPress={onBackPress}
              style={styles.iconBtn}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Icon name="chevron-back" size={22} color={colors.text} />
            </TouchableOpacity>
            <Text
              style={[styles.title, styles.titleLeft, { color: colors.text }]}
              numberOfLines={1}
            >
              {title ?? ''}
            </Text>
            <View style={styles.iconBtn} />
          </>
        ) : isLeft && onMenuPress ? (
          <>
            <TouchableOpacity
              onPress={onMenuPress}
              style={styles.iconBtn}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Icon name="menu" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text
              style={[styles.title, styles.titleLeft, { color: colors.text }]}
              numberOfLines={1}
            >
              {title ?? ''}
            </Text>
            <View style={styles.iconBtn} />
          </>
        ) : (
          <>
            {!isLeft && !onBackPress && <View style={styles.iconBtn} />}
            <Text
              style={[styles.title, isLeft && styles.titleLeft, { color: colors.text }]}
              numberOfLines={1}
            >
              {title ?? ''}
            </Text>
            {onMenuPress ? (
              <TouchableOpacity
                onPress={onMenuPress}
                style={styles.iconBtn}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              >
                <Icon name="menu" size={24} color={colors.text} />
              </TouchableOpacity>
            ) : (
              !isLeft && <View style={styles.iconBtn} />
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 14,
    minHeight: 48,
  },
  rowLeft: {
    justifyContent: 'flex-start',
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  titleLeft: {
    flex: 1,
    textAlign: 'left',
    marginLeft: 0,
  },
});
