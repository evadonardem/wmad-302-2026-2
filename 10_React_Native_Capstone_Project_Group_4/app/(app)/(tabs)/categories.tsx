/**
 * Categories Screen - Marketplace
 * Browse products by category: cover images, product counts,
 * sub-category groups, featured brands and pull-to-refresh.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, FlatList, TouchableOpacity, ActivityIndicator, Image, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Title, Text, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { productApi } from '@/services/productApi';
import { createStyles } from '@/constants/categoriesStyles';
import { useColors } from '@/context/ThemeContext';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface Category {
  name: string;
  count: number;
  image?: string;
}

interface Brand {
  name: string;
  count: number;
}

interface Group {
  key: string;
  label: string;
  icon: IconName;
  members: string[];
}

/** Sub-category groups: DummyJSON has a flat category list, so we group related ones. */
const GROUPS: Group[] = [
  { key: 'beauty', label: 'Beauty & Care', icon: 'lipstick', members: ['beauty', 'fragrances', 'skin-care'] },
  { key: 'home', label: 'Home & Living', icon: 'home', members: ['furniture', 'home-decoration', 'kitchen-accessories', 'groceries'] },
  {
    key: 'fashion',
    label: 'Fashion',
    icon: 'hanger',
    members: [
      'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-bags', 'womens-dresses',
      'womens-jewellery', 'womens-shoes', 'womens-watches', 'tops', 'sunglasses',
    ],
  },
  { key: 'tech', label: 'Tech', icon: 'cellphone', members: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'] },
  { key: 'auto', label: 'Sports & Auto', icon: 'basketball', members: ['sports-accessories', 'motorcycle', 'vehicle'] },
];

const MORE_GROUP: Group = { key: 'more', label: 'More', icon: 'package-variant', members: [] };

const groupKeyOf = (category: string): string =>
  GROUPS.find((g) => g.members.includes(category))?.key ?? MORE_GROUP.key;

const prettyName = (slug: string) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export default function CategoriesScreen() {
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = useCallback(async () => {
    try {
      setError(null);
      // One request for everything: counts, cover images and brands
      const [names, all] = await Promise.all([
        productApi.getCategories(),
        productApi.getProducts({ limit: 0, select: 'category,brand,thumbnail,rating' }),
      ]);

      const stats = new Map<string, { count: number; image?: string; best: number }>();
      const brandStats = new Map<string, { count: number; ratingSum: number }>();

      for (const p of all.products) {
        const s = stats.get(p.category) ?? { count: 0, best: -1 };
        s.count += 1;
        // Use the best-rated product's photo as the category cover
        if (p.thumbnail && (p.rating ?? 0) > s.best) {
          s.image = p.thumbnail;
          s.best = p.rating ?? 0;
        }
        stats.set(p.category, s);

        if (p.brand) {
          const b = brandStats.get(p.brand) ?? { count: 0, ratingSum: 0 };
          b.count += 1;
          b.ratingSum += p.rating ?? 0;
          brandStats.set(p.brand, b);
        }
      }

      setCategories(
        names.map((name) => ({
          name,
          count: stats.get(name)?.count ?? 0,
          image: stats.get(name)?.image,
        }))
      );

      setBrands(
        [...brandStats.entries()]
          .map(([name, b]) => ({ name, count: b.count, avg: b.ratingSum / b.count }))
          .sort((a, b) => b.count - a.count || b.avg - a.avg)
          .slice(0, 8)
          .map(({ name, count }) => ({ name, count }))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load categories');
    }
  }, []);

  useEffect(() => {
    void loadCategories().finally(() => setLoading(false));
  }, [loadCategories]);

  // Pull-to-refresh (touch) and the refresh button (web/desktop)
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  }, [loadCategories]);

  const groups = useMemo(() => {
    const hasMore = categories.some((cat) => groupKeyOf(cat.name) === MORE_GROUP.key);
    return hasMore ? [...GROUPS, MORE_GROUP] : GROUPS;
  }, [categories]);

  const visible = useMemo(
    () => (activeGroup === 'all' ? categories : categories.filter((cat) => groupKeyOf(cat.name) === activeGroup)),
    [categories, activeGroup]
  );

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => router.push(`/(app)/(tabs)/search?category=${encodeURIComponent(item.name)}`)}
      activeOpacity={0.8}
    >
      <View style={styles.card}>
        <View style={styles.cover}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.coverImage} resizeMode="contain" />
          ) : (
            <MaterialCommunityIcons name={getCategoryIcon(item.name)} size={48} color={c.primary} />
          )}
          <View style={styles.iconBadge}>
            <MaterialCommunityIcons name={getCategoryIcon(item.name)} size={18} color={c.primary} />
          </View>
        </View>
        <View style={styles.cardContent}>
          <Title style={styles.categoryName} numberOfLines={1}>
            {prettyName(item.name)}
          </Title>
          <Text style={styles.categoryCount}>
            {item.count} {item.count === 1 ? 'product' : 'products'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const header = (
    <View>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Title style={styles.pageTitle}>Categories</Title>
          <Text style={styles.pageSubtitle}>Browse products by category</Text>
        </View>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={onRefresh}
          disabled={refreshing}
          accessibilityLabel="Refresh categories"
        >
          {refreshing ? (
            <ActivityIndicator size="small" color={c.primary} />
          ) : (
            <MaterialCommunityIcons name="refresh" size={22} color={c.primary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Sub-category navigation */}
      <View style={styles.groupRow}>
        {[{ key: 'all', label: 'All', icon: 'view-grid-outline' as IconName }, ...groups].map((g) => {
          const active = activeGroup === g.key;
          return (
            <TouchableOpacity
              key={g.key}
              style={[styles.groupChip, active && styles.groupChipActive]}
              onPress={() => setActiveGroup(g.key)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name={g.icon} size={16} color={active ? c.onPrimary : c.primary} />
              <Text style={[styles.groupChipText, active && styles.groupChipTextActive]}>{g.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const footer = brands.length > 0 && (
    <View style={styles.brandsSection}>
      <Title style={styles.sectionTitle}>Featured Brands</Title>
      <View style={styles.brandsWrap}>
        {brands.map((b) => (
          <TouchableOpacity
            key={b.name}
            style={styles.brandChip}
            onPress={() => router.push(`/(app)/(tabs)/search?brand=${encodeURIComponent(b.name)}`)}
            activeOpacity={0.8}
          >
            <View style={styles.brandAvatar}>
              <Text style={styles.brandInitial}>{b.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View>
              <Text style={styles.brandName} numberOfLines={1}>{b.name}</Text>
              <Text style={styles.brandCount}>
                {b.count} {b.count === 1 ? 'product' : 'products'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={c.primary} />
        <Text style={styles.loadingText}>Loading categories...</Text>
      </View>
    );
  }

  if (error && categories.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button mode="contained" onPress={onRefresh} style={styles.retryButton}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={visible}
        renderItem={renderCategory}
        keyExtractor={(item) => item.name}
        numColumns={2}
        columnWrapperStyle={styles.gridWrapper}
        contentContainerStyle={styles.gridContent}
        ListHeaderComponent={header}
        ListFooterComponent={footer || undefined}
        ListEmptyComponent={<Text style={styles.emptyText}>No categories in this group.</Text>}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[c.primary]} tintColor={c.primary} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function getCategoryIcon(category: string): IconName {
  const icons: Record<string, IconName> = {
    beauty: 'lipstick',
    fragrances: 'spray',
    furniture: 'sofa',
    groceries: 'cart',
    'home-decoration': 'home',
    'kitchen-accessories': 'silverware-fork-knife',
    laptops: 'laptop',
    'mens-shirts': 'tshirt-crew',
    'mens-shoes': 'shoe-formal',
    'mens-watches': 'watch',
    'mobile-accessories': 'headphones',
    motorcycle: 'motorbike',
    'skin-care': 'face-woman',
    smartphones: 'cellphone',
    'sports-accessories': 'basketball',
    sunglasses: 'sunglasses',
    tablets: 'tablet',
    tops: 'tshirt-v',
    vehicle: 'car',
    'womens-bags': 'bag-personal',
    'womens-dresses': 'hanger',
    'womens-jewellery': 'diamond-stone',
    'womens-shoes': 'shoe-heel',
    'womens-watches': 'watch-variant',
  };
  return icons[category] || 'package-variant';
}
