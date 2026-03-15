import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { FlashList } from '@shopify/flash-list';
import { useTheme } from '../theme/ThemeContext';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/slices/productSlice';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import type { Product } from '../store/slices/productSlice';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

const GREETING_HEIGHT = 88;
const GUEST_LIMIT = 6;

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const username = useAppSelector((s) => s.user.username);
  const isGuest = useAppSelector((s) => s.user.isGuest);
  const { items, loading, error } = useAppSelector((s) => s.products);
  const [search, setSearch] = useState('');
  const [focusKey, setFocusKey] = useState(0);
  const scrollY = useSharedValue(0);

  useFocusEffect(
    useCallback(() => {
      setFocusKey((k) => k + 1);
    }, []),
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const displayItems = useMemo(() => {
    const list = items;
    const q = search.trim().toLowerCase();
    const filtered = q
      ? list.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q),
        )
      : list;
    return isGuest ? filtered.slice(0, GUEST_LIMIT) : filtered;
  }, [items, search, isGuest]);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollY.value = e.nativeEvent.contentOffset.y;
    },
    [scrollY],
  );

  const greetingStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, GREETING_HEIGHT],
      [1, 0],
      Extrapolation.CLAMP,
    );
    const translateY = interpolate(
      scrollY.value,
      [0, GREETING_HEIGHT],
      [0, -24],
      Extrapolation.CLAMP,
    );
    return { opacity, transform: [{ translateY }] };
  });

  const searchStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [GREETING_HEIGHT * 0.4, GREETING_HEIGHT + 16],
      [0, 1],
      Extrapolation.CLAMP,
    );
    const translateY = interpolate(
      scrollY.value,
      [0, GREETING_HEIGHT],
      [16, 0],
      Extrapolation.CLAMP,
    );
    return { opacity, transform: [{ translateY }] };
  });

  const goToProduct = useCallback(
    (product: Product) => {
      const parent = navigation.getParent();
      (parent as any)?.navigate('ProductDetail', { product });
    },
    [navigation],
  );

  const renderItem = useMemo(
    () =>
      ({ item, index }: { item: Product; index: number }) =>
        (
          <View style={styles.itemWrap}>
            <ProductCard product={item} index={index} onPress={goToProduct} inList />
          </View>
        ),
    [goToProduct],
  );

  const keyExtractor = useMemo(() => (item: Product) => String(item.id), []);

  const headerHeight = GREETING_HEIGHT + Math.max(insets.top, 16);
  const minGuestHeaderHeight = Math.max(insets.top, 16) + 8;

  const guestHeaderStyle = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, GREETING_HEIGHT],
      [headerHeight, minGuestHeaderHeight],
      Extrapolation.CLAMP,
    );
    return { height };
  }, [headerHeight, minGuestHeaderHeight]);

  const ListHeader = useMemo(() => {
    if (isGuest) {
      return <Animated.View style={[styles.headerSpacer, guestHeaderStyle]} />;
    }
    return <View style={[styles.headerSpacer, { height: headerHeight }]} />;
  }, [isGuest, headerHeight, guestHeaderStyle]);

  const ListFooter = useMemo(
    () =>
      isGuest ? (
        <View style={styles.guestCtaWrap}>
          <Text style={[styles.guestCta, { color: colors.textSecondary }]}>
            Sign in to see all products and full features
          </Text>
        </View>
      ) : null,
    [isGuest, colors.textSecondary],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        key={focusKey}
        style={[
          styles.stickyTop,
          { paddingTop: Math.max(insets.top, 16), backgroundColor: colors.background },
        ]}
        pointerEvents="box-none"
      >
        <Animated.View style={[styles.greetingWrap, greetingStyle]}>
          <Text style={[styles.greeting, { color: colors.text }]}>
            Hi, {username || 'Guest'}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Browse products
          </Text>
        </Animated.View>
        {!isGuest && (
          <Animated.View
            style={[styles.searchOverlay, searchStyle]}
            pointerEvents="box-none"
          >
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search products..."
            />
          </Animated.View>
        )}
      </View>
      {error ? (
        <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
      ) : null}
      <FlashList
        data={displayItems}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              {loading ? 'Loading...' : 'No products to show'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stickyTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 24,
    paddingBottom: 8,
    backgroundColor: 'transparent',
  },
  greetingWrap: { paddingVertical: 8 },
  greeting: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 4 },
  searchOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 40,
    marginHorizontal:20
  },
  listContent: { paddingHorizontal: 24, paddingBottom: 24 },
  itemWrap: { flex: 1, padding: 4 },
  error: { padding: 16, textAlign: 'center' },
  emptyWrap: { paddingVertical: 48, alignItems: 'center' },
  emptyText: { fontSize: 15 },
  headerSpacer: { width: '100%' },
  guestCtaWrap: { paddingVertical: 24, alignItems: 'center' },
  guestCta: { fontSize: 14 },
});
