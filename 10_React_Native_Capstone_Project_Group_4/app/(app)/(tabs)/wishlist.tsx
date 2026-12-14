import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, View } from 'react-native';
import { Button, Card, Title, Text } from 'react-native-paper';
import { useFocusEffect, useRouter } from 'expo-router';
import { Product } from '@/types/product';
import { productApi } from '@/services/productApi';
import { favoritesStorage } from '@/utils/storage';
import { useColors } from '@/context/ThemeContext';

export default function WishlistScreen() {
  const c = useColors();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const ids = await favoritesStorage.getIds();
      const results = await Promise.allSettled(ids.map((id) => productApi.getProductById(id)));
      const loadedProducts = results.flatMap((result) =>
        result.status === 'fulfilled' ? [result.value] : []
      );
      setProducts(loadedProducts);
      if (results.some((result) => result.status === 'rejected')) {
        setError('Some saved products could not be loaded. Try again later.');
      }
    } catch (loadError: unknown) {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadWishlist();
    }, [loadWishlist])
  );

  const removeProduct = async (product: Product) => {
    try {
      await favoritesStorage.removeId(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
    } catch (removeError: unknown) {
      Alert.alert(
        'Could not remove item',
        removeError instanceof Error ? removeError.message : 'Please try again.'
      );
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>Wishlist</Title>
      {loading ? <ActivityIndicator size="large" color={c.primary} /> : null}
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      {!loading && products.length === 0 ? (
        <View style={{ alignItems: 'center', paddingVertical: 48 }}>
          <Text style={{ color: c.textMuted }}>Your wishlist is empty.</Text>
          <Button
            mode="contained"
            style={{ marginTop: 16 }}
            onPress={() => router.replace('/(app)/(tabs)/home')}
          >
            Browse Products
          </Button>
        </View>
      ) : null}
      {products.map((product) => (
        <Card
          key={product.id}
          style={{ marginBottom: 12 }}
          onPress={() => router.push(`/(app)/(tabs)/product/${product.id}`)}
        >
          <Card.Content style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
              source={{ uri: product.thumbnail }}
              style={{ width: 76, height: 76, backgroundColor: c.surfaceAlt, borderRadius: 8 }}
              resizeMode="contain"
            />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text numberOfLines={2} style={{ fontWeight: '600', color: c.text }}>
                {product.title}
              </Text>
              <Text style={{ color: c.primary, marginTop: 4 }}>
                ${product.price.toFixed(2)}
              </Text>
            </View>
            <Button
              icon="heart"
              textColor={c.danger}
              onPress={() => void removeProduct(product)}
              compact
            >
              Remove
            </Button>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}
