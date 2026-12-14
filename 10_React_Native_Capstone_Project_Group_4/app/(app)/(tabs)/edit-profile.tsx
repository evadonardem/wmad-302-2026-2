import React, { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { Button, TextInput, Title, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/context/ThemeContext';

export default function EditProfileScreen() {
  const c = useColors();
  const router = useRouter();
  const { user, updateProfile } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Complete all fields before saving.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await updateProfile({ firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() });
      Alert.alert('Profile updated', 'Your profile information has been saved.');
      router.back();
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={{ padding: 20 }}>
      <Button icon="arrow-left" onPress={() => router.back()} compact>Back</Button>
      <Title style={{ marginVertical: 16 }}>Edit Profile</Title>
      {error ? <Text style={{ color: c.danger, marginBottom: 12 }}>{error}</Text> : null}
      <TextInput label="First name" value={firstName} onChangeText={setFirstName} style={{ marginBottom: 12, backgroundColor: c.surface }} />
      <TextInput label="Last name" value={lastName} onChangeText={setLastName} style={{ marginBottom: 12, backgroundColor: c.surface }} />
      <TextInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={{ marginBottom: 20, backgroundColor: c.surface }} />
      <Button mode="contained" onPress={save} loading={loading} disabled={loading}>Save Profile</Button>
    </ScrollView>
  );
}
