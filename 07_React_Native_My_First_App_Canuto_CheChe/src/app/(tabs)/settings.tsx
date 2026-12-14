import { useState } from 'react';
import { Platform, Share, StyleSheet, Text, View } from 'react-native';
import GeneralSettings, { type SettingsAction } from '@/components/GeneralSettings';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '@/favorites';
import { useTheme, useThemeMode } from '@/theme';

export default function SettingsScreen() {
  const theme = useTheme();
  const { isDarkMode, setIsDarkMode } = useThemeMode();
  const { favorites, removeFavorite } = useFavorites();
  const [message, setMessage] = useState('');

  // Share the saved favorites as plain text (works on phone and on supported browsers).
  const handleShare = async () => {
    const text =
      favorites.length > 0
        ? favorites.map((q) => `"${q.text}" — ${q.author}`).join('\n\n')
        : 'Check out this Dynamic Quote Generator app!';
    try {
      await Share.share({ message: text });
    } catch {
      setMessage('Sharing is not available on this device.');
    }
  };

  // Print the page (browser only).
  const handlePrint = () => {
    const w = globalThis as any;
    if (Platform.OS === 'web' && typeof w.print === 'function') {
      w.print();
    } else {
      setMessage('Printing is only available in the web version.');
    }
  };

  // Remove every saved favorite quote.
  const handleClearFavorites = () => {
    const count = favorites.length;
    [...favorites].forEach((quote) => removeFavorite(quote));
    setMessage(count > 0 ? `Cleared ${count} favorite quote(s).` : 'You have no favorites to clear.');
  };

  // TODO 15 [Data Actions Mapping]: Populate the 'actions' configuration array below.
  // Ensure the first action toggle object displays an <Ionicons name="sunny" /> icon if 'isDarkMode'
  // is true, or an <Ionicons name="moon" /> icon if false.
  // The 'onPress' function must invert the current boolean state value of 'isDarkMode'
  // (use setIsDarkMode) upon execution.
  const actions: SettingsAction[] = [
    {
      icon: isDarkMode
        ? <Ionicons name="sunny" size={22} color={theme.colors.text} />
        : <Ionicons name="moon" size={22} color={theme.colors.text} />,
      name: isDarkMode ? 'Light Mode' : 'Dark Mode',
      onPress: () => setIsDarkMode((prev) => !prev),
    },
    {
      icon: <Ionicons name="color-palette" size={22} color={theme.colors.text} />,
      name: 'Theme',
      onPress: () => setMessage(`Current theme: ${isDarkMode ? 'Dark' : 'Light'}`),
    },
    {
      icon: <Ionicons name="print" size={22} color={theme.colors.text} />,
      name: 'Print',
      onPress: handlePrint,
    },
    {
      icon: <Ionicons name="share-social" size={22} color={theme.colors.text} />,
      name: 'Share',
      onPress: handleShare,
    },
    {
      icon: <Ionicons name="trash" size={22} color={theme.colors.text} />,
      name: `Clear Favorites (${favorites.length})`,
      onPress: handleClearFavorites,
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <GeneralSettings actions={actions} />
      {message !== '' && (
        <Text style={[styles.message, { color: theme.colors.textSecondary }]}>{message}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    padding: 16,
    gap: 16,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
  },
});