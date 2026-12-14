/**
 * Search Screen - Marketplace
 * Search and filter products from DummyJSON.
 */
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, ScrollView, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Card, Title, Button, TextInput as PaperTextInput, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { productApi } from '@/services/productApi';
import { Product } from '@/types/product';
import { createStyles } from '@/constants/searchStyles';
import { useColors } from '@/context/ThemeContext';

export default function SearchScreen() {
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const router = useRouter();
  const { category: routeCategory, brand: routeBrand } = useLocalSearchParams<{ category?: string; brand?: string }>();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'discount' | 'newest'>('rating');
  const [error, setError] = useState<string | null>(null);

  const [categories, setCategories] = useState<string[]>([]);

  const loadResults = useCallback(async (searchQuery: string, category: string | null, brandName: string | null = null) => {
    setLoading(true);
    setError(null);
    try {
      const response = searchQuery.trim()
        ? await productApi.searchProducts(searchQuery.trim(), { limit: 100 })
        : category
          ? await productApi.getProductsByCategory(category, { limit: 100 })
          : await productApi.getProducts({ limit: brandName ? 0 : 100 });
      let products =
        category && searchQuery.trim()
          ? response.products.filter((product) => product.category === category)
          : response.products;
      if (brandName) products = products.filter((product) => product.brand === brandName);
      setResults(products);
    } catch (fetchError: unknown) {
      setError(fetchError instanceof Error ? fetchError.message : 'Failed to load products');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const category = Array.isArray(routeCategory) ? routeCategory[0] : routeCategory;
    const brandParam = Array.isArray(routeBrand) ? routeBrand[0] : routeBrand;
    setSelectedCategory(category ?? null);
    setBrand(brandParam ?? null);
    void loadResults('', category ?? null, brandParam ?? null);
  }, [loadResults, routeCategory, routeBrand]);

  useEffect(() => {
    productApi.getCategories()
      .then(setCategories)
      .catch((fetchError: unknown) => {
        setError(fetchError instanceof Error ? fetchError.message : 'Failed to load categories');
      });
  }, []);

  const handleSearch = () => void loadResults(query, selectedCategory, brand);

  const renderResult = ({ item }: { item: Product }) => {
    const discountedPrice = item.price * (1 - item.discountPercentage / 100);
    return (
      <TouchableOpacity
        style={styles.resultCard}
        onPress={() => router.push(`/(app)/(tabs)/product/${item.id}`)}
      >
        <Card style={styles.card} elevation={1}>
          <View style={styles.resultContent}>
            <Image source={{ uri: item.thumbnail }} style={styles.resultImage} resizeMode="contain" />
            <View style={styles.resultInfo}>
              <Text style={styles.resultCategory}>{item.category}</Text>
              <Title style={styles.resultTitle} numberOfLines={2}>{item.title}</Title>
              <View style={styles.resultPrice}>
                <Text style={styles.currentPrice}>${discountedPrice.toFixed(2)}</Text>
                {item.discountPercentage > 0 && (
                  <Text style={styles.originalPrice}>${item.price.toFixed(2)}</Text>
                )}
              </View>
              <Text style={styles.resultDetails}>
                ⭐ {item.rating} · {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </Text>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <PaperTextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          left={<MaterialCommunityIcons name="magnify" size={24} color={c.textMuted} style={{ marginLeft: 12 }} />}
          right={
            query ? (
              <TouchableOpacity
                onPress={() => {
                  setQuery('');
                  void loadResults('', selectedCategory, brand);
                }}
                style={styles.clearButton}
              >
                <MaterialCommunityIcons name="close" size={24} color={c.textMuted} style={{ marginRight: 12 }} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={handleSearch} disabled={loading} style={styles.searchButton}>
                {loading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <MaterialCommunityIcons name="magnify" size={24} color="white" />
                )}
              </TouchableOpacity>
            )
          }
        />
      </View>

      {/* Category Filters */}
      <View style={styles.filterSection}>
        <Title style={styles.filterTitle}>Categories</Title>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedCategory === item && styles.filterChipSelected,
              ]}
              onPress={() => {
                const category = selectedCategory === item ? null : item;
                setSelectedCategory(category);
                void loadResults(query, category, brand);
              }}
            >
              <Text style={[
                styles.filterChipText,
                selectedCategory === item && styles.filterChipTextSelected,
              ]}>
                {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
        />
      </View>

      {/* Active brand filter (from Featured Brands) */}
      {brand && (
        <View style={styles.filterSection}>
          <TouchableOpacity
            style={[styles.filterChip, styles.filterChipSelected]}
            onPress={() => {
              setBrand(null);
              void loadResults(query, selectedCategory, null);
            }}
          >
            <Text style={[styles.filterChipText, styles.filterChipTextSelected]}>Brand: {brand}  ✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Sort Options */}
      <View style={styles.sortSection}>
        <Title style={styles.filterTitle}>Sort By</Title>
        <View style={styles.sortOptions}>
          {(['price', 'rating', 'discount', 'newest'] as const).map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.sortChip,
                sortBy === option && styles.sortChipSelected,
              ]}
              onPress={() => setSortBy(option)}
            >
              <Text style={[
                styles.sortChipText,
                sortBy === option && styles.sortChipTextSelected,
              ]}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Results */}
      <View style={styles.resultsSection}>
        <Title style={styles.resultsTitle}>
          Results {query ? `for "${query}"` : ''} {results.length > 0 && `(${results.length})`}
        </Title>
        {loading ? (
          <View style={styles.loadingCenter}>
            <ActivityIndicator size="large" color={c.primary} />
          </View>
        ) : error ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>{error}</Text>
            <Button mode="contained" onPress={() => void loadResults(query, selectedCategory, brand)}>Retry</Button>
          </View>
        ) : results.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="magnify" size={64} color={c.border} />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>
              {query ? 'Try a different search term' : 'Try another category or search term'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={[...results].sort((a, b) => {
              if (sortBy === 'price') return a.price - b.price;
              if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
              if (sortBy === 'newest') return Date.parse(b.meta.createdAt) - Date.parse(a.meta.createdAt);
              return b.rating - a.rating;
            })}
            renderItem={renderResult}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false} // the page's ScrollView does the scrolling
            contentContainerStyle={styles.resultsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </View>

    </ScrollView>
  );
}