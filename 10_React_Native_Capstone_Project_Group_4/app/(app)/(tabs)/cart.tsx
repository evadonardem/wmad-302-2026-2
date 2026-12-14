import React, { useMemo } from 'react';
import { View, FlatList, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Title, IconButton, Dialog, Portal, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { accountStorage } from '@/services/accountStorage';
import { productApi } from '@/services/productApi';
import { CartItem } from '@/types/product';
import { OrderRecord } from '@/types/account';
import { createStyles } from '@/constants/cartStyles';
import { useColors } from '@/context/ThemeContext';

export default function CartScreen() {
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const router = useRouter();
  const { user } = useAuth();
  const { items, isHydrated, error, updateQuantity, removeItem, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = React.useState<'confirm' | 'success' | null>(null);
  const [checkingOut, setCheckingOut] = React.useState(false);
  const [checkoutError, setCheckoutError] = React.useState<string | null>(null);
  const [placedOrderId, setPlacedOrderId] = React.useState<string | null>(null);
  const [itemToRemove, setItemToRemove] = React.useState<CartItem | null>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountedTotal = items.reduce(
    (sum, item) => sum + item.price * (1 - item.discountPercentage / 100) * item.quantity,
    0
  );
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (!user) {
      setCheckoutError('Sign in before placing an order.');
      return;
    }
    if (items.length === 0) return;
    setCheckoutError(null);
    setCheckoutStep('confirm');
  };

  const placeOrder = async () => {
    if (!user || items.length === 0) return;
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const response = await productApi.addCart({
        // DummyJSON only accepts its own user ids (1-208); local accounts use id 1 for the mock cart
        userId: user.isLocal ? 1 : user.id,
        products: items.map((item) => ({
          id: item.productId,
          quantity: item.quantity,
        })),
      });
      const order: OrderRecord = {
        id: `${response.id}-${Date.now()}`,
        createdAt: new Date().toISOString(),
        total: discountedTotal,
        items: items.map((item) => ({ ...item })),
      };
      await accountStorage.addOrder(user.id, order);
      await clearCart();
      setPlacedOrderId(String(order.id));
      setCheckoutStep('success');
    } catch (checkoutError: unknown) {
      setCheckoutError(
        checkoutError instanceof Error ? checkoutError.message : 'Please try again.'
      );
    } finally {
      setCheckingOut(false);
    }
  };

  const renderItem = ({ item }: { item: CartItem }) => {
    const discountedPrice = item.price * (1 - item.discountPercentage / 100);
    return (
      <View style={styles.cartItem}>
        <Image source={{ uri: item.thumbnail }} style={styles.itemImage} resizeMode="contain" />
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
          <View style={styles.itemPriceRow}>
            <Text style={styles.itemCurrentPrice}>${discountedPrice.toFixed(2)}</Text>
            {item.discountPercentage > 0 && (
              <Text style={styles.itemOriginalPrice}>${item.price.toFixed(2)}</Text>
            )}
          </View>
          <View style={styles.quantityControls}>
            <IconButton
              icon="minus"
              size={20}
              onPress={() => updateQuantity(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              accessibilityLabel="Decrease quantity"
            />
            <Text style={styles.quantityText}>{item.quantity}</Text>
            <IconButton
              icon="plus"
              size={20}
              onPress={() => updateQuantity(item.productId, item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              accessibilityLabel="Increase quantity"
            />
          </View>
        </View>
        <IconButton
          icon="delete-outline"
          size={24}
          iconColor={c.danger}
          onPress={() => setItemToRemove(item)}
          accessibilityLabel="Remove item"
        />
      </View>
    );
  };

  if (!isHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={c.primary} />
        <Text style={styles.loadingText}>Loading cart...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="cart-outline" size={80} color={c.border} />
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptyText}>Add some products to get started</Text>
          <Button
            mode="contained"
            onPress={() => router.push('/(app)/(tabs)/home')}
            style={styles.browseButton}
            contentStyle={styles.buttonContent}
          >
            Continue Shopping
          </Button>
          {error ? <Text style={styles.loadingText}>{error}</Text> : null}
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.productId.toString()}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={
              <View style={styles.header}>
                <Title style={styles.headerTitle}>Shopping Cart ({totalQuantity} items)</Title>
              </View>
            }
          />
          <View style={styles.summaryContainer}>
            {error ? <Text style={styles.loadingText}>{error}</Text> : null}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${total.toFixed(2)}</Text>
            </View>
            {total !== discountedTotal && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discount</Text>
                <Text style={styles.discountValue}>-${(total - discountedTotal).toFixed(2)}</Text>
              </View>
            )}
            <View style={styles.summaryRowDivider} />
            <View style={styles.summaryRowTotal}>
              <Text style={styles.summaryLabelTotal}>Total</Text>
              <Text style={styles.summaryValueTotal}>${discountedTotal.toFixed(2)}</Text>
            </View>
            <Button mode="contained" onPress={handleCheckout} style={styles.checkoutButton}>
              Checkout
            </Button>
          </View>
        </>
      )}
      <Portal>
        <Dialog
          visible={itemToRemove !== null}
          onDismiss={() => setItemToRemove(null)}
        >
          <Dialog.Title>Remove item?</Dialog.Title>
          <Dialog.Content>
            <Text>
              Remove {itemToRemove?.title ?? 'this item'} from your cart?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setItemToRemove(null)}>Cancel</Button>
            <Button
              onPress={() => {
                if (itemToRemove) removeItem(itemToRemove.productId);
                setItemToRemove(null);
              }}
              textColor={c.danger}
            >
              Remove
            </Button>
          </Dialog.Actions>
        </Dialog>
        <Dialog
          visible={checkoutStep !== null}
          dismissable={!checkingOut}
          onDismiss={() => {
            if (!checkingOut) {
              setCheckoutStep(null);
              setCheckoutError(null);
            }
          }}
        >
          <Dialog.Title>
            {checkoutStep === 'success' ? 'Order placed' : 'Confirm checkout'}
          </Dialog.Title>
          <Dialog.Content>
            {checkoutStep === 'success' ? (
              <Text>
                Order #{placedOrderId} was saved to My Orders.
              </Text>
            ) : (
              <>
                <Text>
                  Place your order for ${discountedTotal.toFixed(2)}?
                </Text>
                {checkoutError ? (
                  <Text style={{ color: c.danger, marginTop: 12 }}>{checkoutError}</Text>
                ) : null}
              </>
            )}
          </Dialog.Content>
          <Dialog.Actions>
            {checkoutStep === 'success'
              ? [
                  <Button
                    key="view-orders"
                    onPress={() => {
                      setCheckoutStep(null);
                      router.push('/(app)/(tabs)/orders');
                    }}
                  >
                    View orders
                  </Button>,
                  <Button key="done" onPress={() => setCheckoutStep(null)}>
                    Done
                  </Button>,
                ]
              : [
                  <Button
                    key="cancel"
                    onPress={() => {
                      setCheckoutStep(null);
                      setCheckoutError(null);
                    }}
                    disabled={checkingOut}
                  >
                    Cancel
                  </Button>,
                  <Button
                    key="place-order"
                    onPress={() => void placeOrder()}
                    loading={checkingOut}
                    disabled={checkingOut || items.length === 0}
                  >
                    Place order
                  </Button>,
                ]}
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}