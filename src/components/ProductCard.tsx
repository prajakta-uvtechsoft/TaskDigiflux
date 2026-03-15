import React, { useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import type { Product } from '../store/slices/productSlice';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

type Props = {
  product: Product;
  index: number;
  onPress: (product: Product) => void;
  inList?: boolean;
};

export function ProductCard({ product, index, onPress, inList }: Props) {
  const { colors } = useTheme();

  const handlePress = useCallback(() => onPress(product), [onPress, product]);

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.surface },
    Platform.OS === 'android' ? styles.cardElevation : styles.cardShadow,
  ];

  return (
    <Animated.View
      entering={FadeInRight.delay(index * 40).springify()}
      style={[styles.wrap, inList && styles.wrapList]}
    >
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={handlePress}
        style={cardStyle}
      >
        <View style={[styles.imageWrap, { backgroundColor: colors.background }]}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        </View>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          ${product.price.toFixed(2)}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: CARD_WIDTH, marginBottom: 16 },
  wrapList: { width: undefined, flex: 1 },
  card: {
    borderRadius: 16,
    padding: 14,
    minHeight: 240,
    overflow: 'hidden',
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  cardElevation: {
    elevation: 6,
  },
  imageWrap: {
    borderRadius: 12,
    marginBottom: 10,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 110,
  },
  image: { width: '100%', height: 94 },
  title: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  price: { fontSize: 17, fontWeight: '700' },
});
