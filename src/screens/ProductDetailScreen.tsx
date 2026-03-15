import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInRight,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { CustomHeader } from '../components/CustomHeader';
import type { Product } from '../store/slices/productSlice';
import type { RouteProp } from '@react-navigation/native';

const { width } = Dimensions.get('window');

type ProductDetailRoute = RouteProp<
  { ProductDetail: { product: Product } },
  'ProductDetail'
>;

type Props = {
  route: ProductDetailRoute;
};

export function ProductDetailScreen({ route }: Props) {
  const { product } = route.params;
  const { colors } = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader
        title="Product"
        titlePosition="left"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeIn.duration(400)}
          style={[styles.imageWrap, { backgroundColor: colors.surface }]}
        >
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </Animated.View>
        <Animated.View
          entering={FadeInDown.delay(100).duration(350).springify()}
          style={styles.section}
        >
          <Text style={[styles.title, { color: colors.text }]}>
            {product.title}
          </Text>
        </Animated.View>
        <Animated.View
          entering={SlideInRight.delay(180).duration(320).springify()}
          style={styles.priceRow}
        >
          <Text style={[styles.price, { color: colors.primary }]}>
            ${product.price.toFixed(2)}
          </Text>
          <View
            style={[styles.ratingBadge, { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
              ★ {product.rating.rate} ({product.rating.count})
            </Text>
          </View>
        </Animated.View>
        <Animated.View
          entering={FadeInUp.delay(260).duration(320).springify()}
          style={[styles.badge, { backgroundColor: colors.surface }]}
        >
          <Text style={[styles.category, { color: colors.textSecondary }]}>
            {product.category}
          </Text>
        </Animated.View>
        <Animated.View
          entering={FadeIn.delay(340).duration(400)}
          style={styles.descSection}
        >
          <Text style={[styles.descLabel, { color: colors.textSecondary }]}>
            Description
          </Text>
          <Text style={[styles.desc, { color: colors.text }]}>
            {product.description}
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  content: { padding: 24, paddingBottom: 40 },
  imageWrap: {
    width: width - 48,
    alignSelf: 'center',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  image: { width: '100%', height: 260, alignSelf: 'center' },
  section: { marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  price: { fontSize: 28, fontWeight: '800' },
  ratingBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  ratingText: { fontSize: 13, fontWeight: '600' },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 20,
  },
  category: { fontSize: 14, textTransform: 'capitalize', fontWeight: '600' },
  descSection: { marginTop: 4 },
  descLabel: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  desc: { fontSize: 15, lineHeight: 24 },
});
