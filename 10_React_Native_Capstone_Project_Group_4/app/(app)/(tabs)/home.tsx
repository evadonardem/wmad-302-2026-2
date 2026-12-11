/**
 * Home Screen - Marketplace Shop Tab
 * Students implement: Product grid, categories, flash deals, recommendations
 * APIs: https://dummyjson.com/docs/products
 */
import React, { useState, useEffect, useMemo } from 'react';
import { View, ScrollView, FlatList, TouchableOpacity, Image, ActivityIndicator, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { Card, Title, Button, Badge, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { productApi } from '@/services/productApi';
import { Product } from '@/types/product';
import { createStyles } from '@/constants/homeStyles';
import { useColors } from '@/context/ThemeContext';
import { AuroraHeader, ThemeToggle } from '@/components/AuroraKit';

export default function HomeScreen() {
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const router = useRouter();
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      const [productsData, categoriesData] = await Promise.all([
        productApi.getProducts({ limit: 20 }),
        productApi.getCategories(),
      ]);
      setProducts(productsData.products);
      setCategories(categoriesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => fetchData(true);

  const renderProduct = ({ item }: { item: Product }) => {
    const discountedPrice = item.price * (1 - item.discountPercentage / 100);

    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => router.push(`/(app)/(tabs)/product/${item.id}`)}
        activeOpacity={0.8}
      >
        <Card style={styles.card} elevation={2}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.productImage}
              resizeMode="contain"
            />
            {item.discountPercentage > 0 && (
              <Badge style={styles.discountBadge}>
                {`-${Math.round(item.discountPercentage)}%`}
              </Badge>
            )}
          </View>
          <Card.Content style={styles.cardContent}>
            <Text style={styles.productCategory}>{item.category}</Text>
            <Title style={styles.productTitle} numberOfLines={2}>
              {item.title}
            </Title>
            <View style={styles.priceRow}>
              <Text style={styles.currentPrice}>${discountedPrice.toFixed(2)}</Text>
              {item.discountPercentage > 0 && (
                <Text style={styles.originalPrice}>${item.price.toFixed(2)}</Text>
              )}
            </View>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingText}>
                ⭐ {item.rating.toFixed(1)} · {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </Text>
            </View>
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={c.primary} />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button mode="contained" onPress={() => fetchData()} style={styles.retryButton}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollView}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[c.primary]} />
      }
      contentContainerStyle={styles.scrollContent}
    >
      {/* Shopee-inspired header */}
      <AuroraHeader style={styles.welcomeContainer}>
        <View style={styles.searchRow}>
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => router.push('/(app)/(tabs)/search')}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="magnify" size={22} color={c.primary} />
            <Text style={styles.searchPlaceholder}>Search products</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerCart}
            onPress={() => router.push('/(app)/(tabs)/cart')}
          >
            <MaterialCommunityIcons name="cart-outline" size={25} color={c.onPrimary} />
          </TouchableOpacity>
          <ThemeToggle />
        </View>
        <View style={styles.welcomeTextContainer}>
          <Text style={styles.welcomeGreeting}>
            {user ? `Hello, ${user.firstName}` : 'Welcome to ShopHub'}
          </Text>
          <Text style={styles.welcomeSubtitle}>Fresh finds and great deals</Text>
        </View>
      </AuroraHeader>

      {/* Categories */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Title style={styles.sectionTitle}>Categories</Title>
        </View>
        <FlatList
          data={categories.slice(0, 10)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.categoryChip}
              onPress={() => router.push(`/(app)/(tabs)/search?category=${encodeURIComponent(item)}`)}
            >
              <Text style={styles.categoryChipText}>
                {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
        />
      </View>

      {/* Flash Deals */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Title style={styles.sectionTitle}>⚡ Flash Deals</Title>
          <TouchableOpacity
            style={styles.seeAll}
            onPress={() => router.push('/(app)/(tabs)/flash-deals')}
          >
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={[...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 5)}
          renderItem={renderProduct}
          scrollEnabled={false} // the page's ScrollView does the scrolling
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
        />
      </View>

      {/* Recommended Products */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Title style={styles.sectionTitle}>Recommended for You</Title>
          <TouchableOpacity onPress={() => router.push('/(app)/(tabs)/search')} style={styles.seeAll}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={products.slice(0, 10)}
          renderItem={renderProduct}
          scrollEnabled={false} // the page's ScrollView does the scrolling
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          }
        />
      </View>
    </ScrollView>
  );
}