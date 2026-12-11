import AsyncStorage from '@react-native-async-storage/async-storage';
import { DeliveryAddress, OrderRecord, PaymentMethod } from '@/types/account';

function storageKey(
  userId: number,
  type: 'orders' | 'addresses' | 'payments' | 'hidden-remote-orders'
): string {
  return `account_${userId}_${type}`;
}

async function readList<T>(key: string): Promise<T[]> {
  const value = await AsyncStorage.getItem(key);
  if (value === null) return [];

  const parsed: unknown = JSON.parse(value);
  if (!Array.isArray(parsed)) {
    throw new Error(`Invalid saved data for ${key}`);
  }
  return parsed as T[];
}

export const accountStorage = {
  getOrders: (userId: number) => readList<OrderRecord>(storageKey(userId, 'orders')),
  addOrder: async (userId: number, order: OrderRecord) => {
    const key = storageKey(userId, 'orders');
    const orders = await readList<OrderRecord>(key);
    await AsyncStorage.setItem(key, JSON.stringify([order, ...orders]));
  },
  removeOrder: async (userId: number, orderId: string | number) => {
    const key = storageKey(userId, 'orders');
    const orders = await readList<OrderRecord>(key);
    await AsyncStorage.setItem(
      key,
      JSON.stringify(orders.filter((order) => String(order.id) !== String(orderId)))
    );
  },
  clearShoppingData: (userId: number) =>
    AsyncStorage.multiRemove([
      storageKey(userId, 'orders'),
      storageKey(userId, 'addresses'),
      storageKey(userId, 'payments'),
      storageKey(userId, 'hidden-remote-orders'),
    ]),
  getAddresses: (userId: number) =>
    readList<DeliveryAddress>(storageKey(userId, 'addresses')),
  setAddresses: (userId: number, addresses: DeliveryAddress[]) =>
    AsyncStorage.setItem(storageKey(userId, 'addresses'), JSON.stringify(addresses)),
  getPaymentMethods: (userId: number) =>
    readList<PaymentMethod>(storageKey(userId, 'payments')),
  setPaymentMethods: (userId: number, methods: PaymentMethod[]) =>
    AsyncStorage.setItem(storageKey(userId, 'payments'), JSON.stringify(methods)),
};
