import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/slices/productSlice';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import type { Product } from '../store/slices/productSlice';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

const ALL_CATEGORIES = 'All';

export function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const username = useAppSelector(s => s.user.username);
  const { items, loading, error } = useAppSelector(s => s.products);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [focusKey, setFocusKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setFocusKey(k => k + 1);
    }, []),
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = useMemo(() => {
    const set = new Set<string>(items.map(p => p.category));
    return [ALL_CATEGORIES, ...Array.from(set).sort()];
  }, [items]);

  const filteredItems = useMemo(() => {
    let list = items;
    if (category !== ALL_CATEGORIES) {
      list = list.filter(p => p.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [items, category, search]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await dispatch(fetchProducts());
    setRefreshing(false);
  }, [dispatch]);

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
            <ProductCard
              product={item}
              index={index}
              onPress={goToProduct}
              inList
            />
          </View>
        ),
    [goToProduct],
  );

  const keyExtractor = useMemo(() => (item: Product) => String(item.id), []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View key={focusKey} style={styles.contentWrap}>
        <Animated.View
          entering={FadeInDown.duration(300)}
          style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}
        >
          <Text style={[styles.title, { color: colors.text }]}>
            Hi, {username || 'User'}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Browse and search products
          </Text>
        </Animated.View>
        <Animated.View
          entering={FadeInDown.delay(80).duration(300)}
          style={styles.searchWrap}
        >
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name or category..."
          />
        </Animated.View>
        <Animated.View
          entering={FadeInDown.delay(120).duration(300)}
          style={styles.filterWrap}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {categories.map(cat => {
              const isActive = cat === category;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setCategory(cat)}
                  activeOpacity={0.8}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: isActive
                        ? colors.primary
                        : colors.surface,
                      borderColor: isActive ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: isActive ? colors.surface : colors.text },
                    ]}
                    numberOfLines={1}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>
        {error ? (
          <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
        ) : null}
        <FlashList
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                {search || category !== ALL_CATEGORIES
                  ? 'No products match your filters'
                  : 'Pull down to load products'}
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing || loading}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentWrap: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  subtitle: { fontSize: 14, marginTop: 4 },
  searchWrap: { paddingHorizontal: 24, paddingBottom: 12 },
  filterWrap: { paddingBottom: 12 },
  chipRow: { paddingHorizontal: 24, flexDirection: 'row', paddingRight: 34 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
  },
  chipText: { fontSize: 14, fontWeight: '600' },
  listContent: { paddingHorizontal: 24, paddingBottom: 24 },
  itemWrap: { flex: 1, padding: 4 },
  error: { padding: 16, textAlign: 'center' },
  emptyWrap: { paddingVertical: 48, alignItems: 'center' },
  emptyText: { fontSize: 15 },
});
