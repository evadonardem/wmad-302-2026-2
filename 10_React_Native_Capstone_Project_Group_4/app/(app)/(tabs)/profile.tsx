/**
 * Profile Screen - Marketplace
 * Marketplace profile, order summary, and account navigation.
 */
import React, { useCallback, useState, useMemo } from 'react';
import { View, ScrollView, Alert, Platform } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { Card, Button, List, Avatar, Divider, Badge, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { accountStorage } from '@/services/accountStorage';
import { favoritesStorage } from '@/utils/storage';
import { createStyles } from '@/constants/profileStyles';
import { useColors } from '@/context/ThemeContext';
import { AuroraHeader, ThemeToggle } from '@/components/AuroraKit';

export default function ProfileScreen() {
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [orderCount, setOrderCount] = useState(0);
  const [spent, setSpent] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useFocusEffect(useCallback(() => {
    if (!user) return;
    let active = true;
    const loadSummary = async () => {
      try {
        const [savedOrders, favorites] = await Promise.all([
          accountStorage.getOrders(user.id),
          favoritesStorage.getIds(),
        ]);
        if (!active) return;
        setOrderCount(savedOrders.length);
        setSpent(savedOrders.reduce((sum, order) => sum + order.total, 0));
        setWishlistCount(favorites.length);
      } catch (error: unknown) {
        console.error('Failed to load saved profile data:', error);
      }
    };
    void loadSummary();
    return () => {
      active = false;
    };
  }, [user]));

  const doLogout = async () => {
    await logout();
    // Back to the login page (the route guard does this too; this makes it immediate)
    router.replace('/(auth)/login');
  };

  const handleLogout = () => {
    // Alert.alert with buttons does nothing on web, so use the browser's confirm there
    if (Platform.OS === 'web') {
      const confirmFn = (globalThis as any).confirm as ((message: string) => boolean) | undefined;
      if (!confirmFn || confirmFn('Are you sure you want to logout?')) void doLogout();
      return;
    }
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => void doLogout() },
    ]);
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.notLoggedIn}>Please log in to view profile</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <AuroraHeader style={styles.header}>
        <Avatar.Image
          size={88}
          source={{ uri: user?.image || 'https://via.placeholder.com/150' }}
          style={styles.avatar}
        />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.username}>@{user?.username}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <View style={{ position: 'absolute', top: 10, right: 10 }}>
          <ThemeToggle />
        </View>
      </AuroraHeader>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{orderCount}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>${spent.toFixed(2)}</Text>
          <Text style={styles.statLabel}>Spent</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{wishlistCount}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
      </View>

      {/* Menu Sections */}
      <View style={styles.section}>
        <Card style={styles.menuCard} elevation={1}>
          <List.Section>
            <List.Item
              title="My Orders"
              description="Track and manage orders"
              left={(props) => (
                <View style={props.style}>
                  <MaterialCommunityIcons name="package-variant" size={24} color={c.primary} />
                  <Badge size={16} style={{ position: 'absolute', right: -4, top: -4 }}>
                    {orderCount}
                  </Badge>
                </View>
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/orders')}
            />
            <Divider style={styles.divider} />
            <List.Item
              title="Wishlist"
              description="Saved items for later"
              left={(props) => (
                <MaterialCommunityIcons name="heart" size={24} color={c.primary} style={props.style} />
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/wishlist')}
            />
            <Divider style={styles.divider} />
            <List.Item
              title="Addresses"
              description="Manage delivery addresses"
              left={(props) => (
                <MaterialCommunityIcons name="map-marker" size={24} color={c.primary} style={props.style} />
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/addresses')}
            />
            <Divider style={styles.divider} />
            <List.Item
              title="Payment Methods"
              description="Manage cards & wallets"
              left={(props) => (
                <MaterialCommunityIcons name="credit-card" size={24} color={c.primary} style={props.style} />
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/payments')}
            />
          </List.Section>
        </Card>
      </View>

      <View style={styles.section}>
        <Card style={styles.menuCard} elevation={1}>
          <List.Section>
            <List.Item
              title="Edit Profile"
              description="Update your information"
              left={(props) => (
                <MaterialCommunityIcons name="account-edit" size={24} color={c.primary} style={props.style} />
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/edit-profile')}
            />
            <Divider style={styles.divider} />
            <List.Item
              title="Settings"
              description="Order notifications and saved data"
              left={(props) => (
                <MaterialCommunityIcons name="cog" size={24} color={c.primary} style={props.style} />
              )}
              right={(props) => <MaterialCommunityIcons name="chevron-right" size={24} color={c.textMuted} style={props.style} />}
              onPress={() => router.push('/(app)/(tabs)/settings')}
            />
          </List.Section>
        </Card>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutButton}
          contentStyle={styles.logoutButtonContent}
          icon="logout"
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </Button>
      </View>

      <View style={styles.version}>
        <Text style={styles.versionText}>Marketplace v1.0.0</Text>
      </View>
    </ScrollView>
  );
}