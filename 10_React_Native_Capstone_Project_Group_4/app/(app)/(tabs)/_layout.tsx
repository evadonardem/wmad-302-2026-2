/**
 * Tabs Layout - Marketplace App Navigation
 * Tabs: Home (Shop), Cart, Profile
 */
import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/context/ThemeContext';

export default function TabsLayout() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // screens without a gradient header keep clear of the status bar
        sceneStyle: { backgroundColor: c.background, paddingTop: insets.top },
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: {
          backgroundColor: c.surface,
          borderTopWidth: 1,
          borderTopColor: c.border,
          elevation: 14,
          shadowColor: c.primary,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.25,
          shadowRadius: 14,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarBadgeStyle: { backgroundColor: c.secondary, color: '#FFFFFF' },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Shop',
          sceneStyle: { backgroundColor: c.background },
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'storefront' : 'storefront-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          tabBarItemStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'cart' : 'cart-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          sceneStyle: { backgroundColor: c.background },
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'account' : 'account-outline'}
              size={24}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarItemStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="product/[id]"
        options={{
          tabBarItemStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen name="orders" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="wishlist" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="addresses" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="payments" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="edit-profile" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="settings" options={{ tabBarItemStyle: { display: 'none' } }} />
      <Tabs.Screen name="flash-deals" options={{ tabBarItemStyle: { display: 'none' } }} />
    </Tabs>
  );
}