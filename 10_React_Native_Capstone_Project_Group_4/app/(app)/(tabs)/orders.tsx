import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { Button, Card, Dialog, Portal, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { accountStorage } from '@/services/accountStorage';
import { OrderRecord } from '@/types/account';
import { useColors } from '@/context/ThemeContext';

export default function OrdersScreen() {
  const c = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [orderToRemove, setOrderToRemove] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const loadOrders = async () => {
      try {
        const savedOrders = await accountStorage.getOrders(user.id);
        if (active) setOrders(savedOrders);
      } catch (loadError: unknown) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Failed to load orders');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadOrders();
    return () => {
      active = false;
    };
  }, [user]);

  const removeOrder = async (order: OrderRecord) => {
    if (!user) return;
    setDeleting(true);
    setError(null);
    try {
      await accountStorage.removeOrder(user.id, order.id);
      setOrders((current) =>
        current.filter((entry) => String(entry.id) !== String(order.id))
      );
      setOrderToRemove(null);
    } catch (removeError: unknown) {
      setError(removeError instanceof Error ? removeError.message : 'Could not remove order');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>My Orders</Title>
      {loading ? <ActivityIndicator size="large" color={c.primary} /> : null}
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      {!loading && orders.length === 0 ? (
        <View style={{ alignItems: 'center', paddingVertical: 48 }}>
          <Text style={{ color: c.textMuted }}>You have no orders yet.</Text>
          <Button mode="contained" style={{ marginTop: 16 }} onPress={() => router.replace('/(app)/(tabs)/home')}>
            Start Shopping
          </Button>
        </View>
      ) : null}
      {orders.map((order) => (
        <Card key={String(order.id)} style={{ marginBottom: 12 }}>
          <Card.Content>
            <Text style={{ color: c.textMuted, marginBottom: 8 }}>
              Order #{order.id} · {new Date(order.createdAt).toLocaleDateString()}
            </Text>
            {order.items.map((item, index) => (
              <Text key={`${item.productId}-${index}`} style={{ marginBottom: 4 }}>
                {item.title} × {item.quantity}
              </Text>
            ))}
            <Text style={{ fontWeight: '700', marginTop: 8 }}>
              Total: ${order.total.toFixed(2)}
            </Text>
            <Button
              icon="delete-outline"
              textColor={c.danger}
              onPress={() => setOrderToRemove(order)}
              style={{ alignSelf: 'flex-start', marginTop: 8 }}
            >
              Remove order
            </Button>
          </Card.Content>
        </Card>
      ))}
      <Portal>
        <Dialog
          visible={orderToRemove !== null}
          onDismiss={() => {
            if (!deleting) setOrderToRemove(null);
          }}
        >
          <Dialog.Title>Remove order?</Dialog.Title>
          <Dialog.Content>
            <Text>This will remove the order from your history.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setOrderToRemove(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button
              onPress={() => {
                if (orderToRemove) void removeOrder(orderToRemove);
              }}
              loading={deleting}
              disabled={deleting}
              textColor={c.danger}
            >
              Remove
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}
