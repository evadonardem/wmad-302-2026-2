import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Button, Card, IconButton, TextInput, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { accountStorage } from '@/services/accountStorage';
import { DeliveryAddress } from '@/types/account';

import { useColors } from '@/context/ThemeContext';
const emptyAddress = { name: '', street: '', city: '', postalCode: '', country: '' };

export default function AddressesScreen() {
  const c = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<DeliveryAddress[]>([]);
  const [form, setForm] = useState(emptyAddress);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    accountStorage.getAddresses(user.id)
      .then(setAddresses)
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : 'Failed to load addresses'))
      .finally(() => setLoading(false));
  }, [user]);

  const save = async (next: DeliveryAddress[]): Promise<boolean> => {
    if (!user) return false;
    try {
      await accountStorage.setAddresses(user.id, next);
      setAddresses(next);
      setError(null);
      return true;
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to save address');
      return false;
    }
  };

  const addAddress = async () => {
    if (Object.values(form).some((value) => !value.trim())) {
      setError('Complete every address field before saving.');
      return;
    }
    if (await save([...addresses, { ...form, id: `${Date.now()}` }])) {
      setForm(emptyAddress);
    }
  };

  const removeAddress = (id: string) => {
    Alert.alert('Remove address', 'Delete this delivery address?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => void save(addresses.filter((address) => address.id !== id)) },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>Delivery Addresses</Title>
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      {loading ? <Text>Loading addresses...</Text> : null}
      {addresses.map((address) => (
        <Card key={address.id} style={{ marginBottom: 12 }}>
          <Card.Title
            title={address.name}
            subtitle={`${address.street}, ${address.city}, ${address.postalCode}, ${address.country}`}
            right={(props) => <IconButton {...props} icon="delete-outline" onPress={() => removeAddress(address.id)} />}
          />
        </Card>
      ))}
      <Card style={{ marginTop: 8 }}>
        <Card.Content>
          <Text style={{ fontSize: 17, fontWeight: '600', marginBottom: 12 }}>Add an address</Text>
          {([
            ['name', 'Recipient name'],
            ['street', 'Street address'],
            ['city', 'City'],
            ['postalCode', 'Postal code'],
            ['country', 'Country'],
          ] as const).map(([field, label]) => (
            <TextInput
              key={field}
              label={label}
              value={form[field]}
              onChangeText={(value) => setForm((current) => ({ ...current, [field]: value }))}
              style={{ marginBottom: 10, backgroundColor: c.surface }}
            />
          ))}
          <Button mode="contained" onPress={addAddress}>Save Address</Button>
        </Card.Content>
      </Card>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
