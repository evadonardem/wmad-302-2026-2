import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, TouchableOpacity, View } from 'react-native';
import { Button, Card, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { productApi } from '@/services/productApi';
import { Product } from '@/types/product';

import { useColors } from '@/context/ThemeContext';
const PAGE_SIZE = 100;

export default function FlashDealsScreen() {
  const c = useColors();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDeals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const allProducts: Product[] = [];
      let total = 0;
      do {
        const page = await productApi.getProducts({
          limit: PAGE_SIZE,
          skip: allProducts.length,
        });
        allProducts.push(...page.products);
        total = page.total;
        if (page.products.length === 0) break;
      } while (allProducts.length < total);
      setProducts([...allProducts].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 20));
    } catch (loadError: unknown) {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load flash deals');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDeals();
  }, [loadDeals]);

  const renderProduct = ({ item }: { item: Product }) => {
    const discountedPrice = item.price * (1 - item.discountPercentage / 100);
    return (
      <TouchableOpacity
        onPress={() => router.push(`/(app)/(tabs)/product/${item.id}`)}
        activeOpacity={0.85}
      >
        <Card style={{ marginHorizontal: 16, marginBottom: 12 }}>
          <Card.Content style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
              source={{ uri: item.thumbnail }}
              style={{ width: 88, height: 88, backgroundColor: c.surfaceAlt, borderRadius: 8 }}
              resizeMode="contain"
            />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ color: c.textMuted, fontSize: 12 }}>{item.category}</Text>
              <Text numberOfLines={2} style={{ color: c.text, fontWeight: '600', marginTop: 4 }}>
                {item.title}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                <Text style={{ color: c.primary, fontWeight: '700' }}>
                  ${discountedPrice.toFixed(2)}
                </Text>
                <Text style={{ color: c.textFaint, textDecorationLine: 'line-through', marginLeft: 8 }}>
                  ${item.price.toFixed(2)}
                </Text>
              </View>
            </View>
            <View style={{ alignItems: 'center', marginLeft: 8 }}>
              <MaterialCommunityIcons name="lightning-bolt" size={22} color={c.secondary} />
              <Text style={{ color: c.secondary, fontWeight: '700' }}>
                -{Math.round(item.discountPercentage)}%
              </Text>
            </View>
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.background }}>
        <ActivityIndicator size="large" color={c.primary} />
        <Text style={{ marginTop: 12, color: c.textMuted }}>Loading all flash deals...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: c.background }}>
        <Text style={{ color: c.danger, textAlign: 'center', marginBottom: 16 }}>{error}</Text>
        <Button mode="contained" onPress={() => void loadDeals()}>Retry</Button>
      </View>
    );
  }

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: c.background }}
      data={products}
      renderItem={renderProduct}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingBottom: 24 }}
      ListHeaderComponent={
        <View style={{ padding: 16 }}>
          <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
          <Title style={{ marginTop: 12 }}>⚡ Flash Deals</Title>
          <Text style={{ color: c.textMuted, marginTop: 4 }}>
            {products.length} products with the biggest discounts
          </Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={{ color: c.textMuted, textAlign: 'center', padding: 32 }}>
          No flash deals are available right now.
        </Text>
      }
    />
  );
}
