import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Card, Dialog, List, Portal, Switch, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { accountStorage } from '@/services/accountStorage';
import { favoritesStorage, getStorageItem, setStorageItem } from '@/utils/storage';

import { useAppTheme, useColors } from '@/context/ThemeContext';
interface AppSettings {
  orderNotificationsEnabled: boolean;
}

const defaultSettings: AppSettings = { orderNotificationsEnabled: false };

export default function SettingsScreen() {
  const c = useColors();
  const { isDark, toggleMode } = useAppTheme();
  const router = useRouter();
  const { user } = useAuth();
  const { clearCart } = useCart();
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getStorageItem<AppSettings>('user_settings')
      .then((saved) => {
        if (saved && typeof saved.orderNotificationsEnabled === 'boolean') {
          setSettings({ orderNotificationsEnabled: saved.orderNotificationsEnabled });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleOrderNotifications = async (enabled: boolean) => {
    const updated = { ...settings, orderNotificationsEnabled: enabled };
    setSaving(true);
    setError(null);
    try {
      await setStorageItem('user_settings', updated);
      setSettings(updated);
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this preference.');
    } finally {
      setSaving(false);
    }
  };

  const clearShoppingData = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    try {
      await Promise.all([
        accountStorage.clearShoppingData(user.id),
        favoritesStorage.setIds([]),
        clearCart(),
      ]);
      setShowClearDialog(false);
    } catch (clearError: unknown) {
      setError(clearError instanceof Error ? clearError.message : 'Could not clear saved data.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>Settings</Title>
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      <Card style={{ marginBottom: 16 }}>
        <List.Item
          title={isDark ? 'Cosmic Aurora (dark)' : 'Aurora Dawn (light)'}
          description="Switch between light and dark mode"
          left={(props) => <List.Icon {...props} icon={isDark ? 'weather-night' : 'weather-sunny'} />}
          right={() => <Switch value={isDark} onValueChange={toggleMode} />}
        />
      </Card>
      <Card style={{ marginBottom: 16 }}>
        <List.Item
          title="Order notifications"
          description="Saved preference only; push notifications are not configured in this demo."
          left={(props) => <List.Icon {...props} icon="bell-outline" />}
          right={() => (
            <Switch
              value={settings.orderNotificationsEnabled}
              onValueChange={(enabled) => void toggleOrderNotifications(enabled)}
              disabled={loading || saving}
            />
          )}
        />
      </Card>
      <Card>
        <Card.Content>
          <Text style={{ fontSize: 17, fontWeight: '600', marginBottom: 8 }}>Privacy and saved data</Text>
          <Text style={{ color: c.textMuted, lineHeight: 20, marginBottom: 16 }}>
            Clear your locally saved cart, wishlist, orders, addresses, and payment methods.
          </Text>
          <Button
            mode="outlined"
            icon="delete-outline"
            textColor={c.danger}
            onPress={() => setShowClearDialog(true)}
            disabled={saving || !user}
          >
            Clear saved shopping data
          </Button>
        </Card.Content>
      </Card>
      <Portal>
        <Dialog
          visible={showClearDialog}
          onDismiss={() => {
            if (!saving) setShowClearDialog(false);
          }}
        >
          <Dialog.Title>Clear saved shopping data?</Dialog.Title>
          <Dialog.Content>
            <Text>This permanently removes your locally saved cart, wishlist, orders, addresses, and payment methods.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowClearDialog(false)} disabled={saving}>Cancel</Button>
            <Button
              onPress={() => void clearShoppingData()}
              loading={saving}
              disabled={saving}
              textColor={c.danger}
            >
              Clear data
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
