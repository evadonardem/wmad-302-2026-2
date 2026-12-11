import React, { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { Button, Card, IconButton, TextInput, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { accountStorage } from '@/services/accountStorage';
import { PaymentMethod } from '@/types/account';
import { useColors } from '@/context/ThemeContext';

export default function PaymentsScreen() {
  const c = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    accountStorage.getPaymentMethods(user.id)
      .then(setMethods)
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : 'Failed to load payment methods'))
      .finally(() => setLoading(false));
  }, [user]);

  const save = async (next: PaymentMethod[]): Promise<boolean> => {
    if (!user) return false;
    try {
      await accountStorage.setPaymentMethods(user.id, next);
      setMethods(next);
      setError(null);
      return true;
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to save payment method');
      return false;
    }
  };

  const addMethod = async () => {
    const digits = cardNumber.replace(/\D/g, '');
    if (!name.trim() || digits.length < 12 || digits.length > 19) {
      setError('Enter the cardholder name and a valid card number.');
      return;
    }
    const brand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'Card';
    if (await save([...methods, { id: `${Date.now()}`, name: name.trim(), brand, last4: digits.slice(-4) }])) {
      setName('');
      setCardNumber('');
    }
  };

  const removeMethod = (id: string) => {
    Alert.alert('Remove payment method', 'Delete this saved payment method?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => void save(methods.filter((method) => method.id !== id)) },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>Payment Methods</Title>
      <Text style={{ color: c.textMuted, marginBottom: 16 }}>
        Demo only: card numbers are not charged or stored; only the last four digits are saved.
      </Text>
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      {loading ? <Text>Loading payment methods...</Text> : null}
      {methods.map((method) => (
        <Card key={method.id} style={{ marginBottom: 12 }}>
          <Card.Title
            title={`${method.brand} ending in ${method.last4}`}
            subtitle={method.name}
            left={(props) => <IconButton {...props} icon="credit-card-outline" />}
            right={(props) => <IconButton {...props} icon="delete-outline" onPress={() => removeMethod(method.id)} />}
          />
        </Card>
      ))}
      <Card style={{ marginTop: 8 }}>
        <Card.Content>
          <Text style={{ fontSize: 17, fontWeight: '600', marginBottom: 12 }}>Add a card</Text>
          <TextInput
            label="Cardholder name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            style={{ marginBottom: 10, backgroundColor: c.surface }}
          />
          <TextInput
            label="Card number"
            value={cardNumber}
            onChangeText={setCardNumber}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={23}
            style={{ marginBottom: 12, backgroundColor: c.surface }}
          />
          <Button mode="contained" onPress={addMethod}>Save Payment Method</Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}
