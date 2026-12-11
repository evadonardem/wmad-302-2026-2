/**
 * Aurora kit - the magic: gradient header, soft backdrop and the animated theme toggle.
 * Dark mode gets twinkling stars. Light mode gets a gentle aurora glow.
 */
import React, { ReactNode, useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';

const native = Platform.OS !== 'web';
const blur = Platform.OS === 'web' ? ({ filter: 'blur(36px)' } as unknown as ViewStyle) : null;

// [left %, top %, size] - fixed so the sky looks the same every time
const STARS: ReadonlyArray<readonly [number, number, number]> = [
  [6, 14, 2], [14, 62, 3], [22, 28, 2], [31, 78, 2], [38, 12, 3], [46, 52, 2], [54, 22, 2],
  [61, 70, 3], [68, 36, 2], [76, 10, 2], [83, 58, 3], [90, 24, 2], [95, 74, 2], [27, 46, 2],
];

function Star({ left, top, size, index }: { left: number; top: number; size: number; index: number }) {
  const opacity = useRef(new Animated.Value(0.25)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(index * 230),
        Animated.timing(opacity, { toValue: 1, duration: 1100, useNativeDriver: native }),
        Animated.timing(opacity, { toValue: 0.2, duration: 1300, useNativeDriver: native }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [index, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: `${left}%`,
        top: `${top}%`,
        width: size,
        height: size,
        borderRadius: size,
        backgroundColor: '#FFFFFF',
        opacity,
      }}
    />
  );
}

/** Stars (dark) or soft glow orbs (light), drawn behind children */
function Sky({ dense = false }: { dense?: boolean }) {
  const { isDark, colors } = useAppTheme();
  if (isDark) {
    const stars = dense ? STARS : STARS.slice(0, 9);
    return (
      <>
        {stars.map(([left, top, size], i) => (
          <Star key={i} left={left} top={top} size={size} index={i} />
        ))}
      </>
    );
  }
  return (
    <>
      <View
        pointerEvents="none"
        style={[styles.orb, { right: -50, top: -60, backgroundColor: colors.gradient[2], opacity: 0.35 }, blur]}
      />
      <View
        pointerEvents="none"
        style={[styles.orb, { left: -70, bottom: -90, backgroundColor: colors.secondary, opacity: 0.22 }, blur]}
      />
    </>
  );
}

/** Gradient header with an aurora glow. Pass the same style the old header used. */
export function AuroraHeader({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const { colors } = useAppTheme();
  // Android draws edge-to-edge now, so push the content below the status bar
  const insets = useSafeAreaInsets();
  const flat = StyleSheet.flatten(style) ?? {};
  const paddingTop = (typeof flat.paddingTop === 'number' ? flat.paddingTop : 0) + insets.top;
  return (
    <LinearGradient
      colors={colors.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[style, { overflow: 'hidden', paddingTop }]}
    >
      <Sky />
      {children}
    </LinearGradient>
  );
}

/** Full-screen soft gradient behind login / register */
export function AuroraBackdrop() {
  const { colors } = useAppTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={colors.backdrop} style={StyleSheet.absoluteFill} />
      <Sky dense />
    </View>
  );
}

/** Sun / moon button that spins when you flip the theme */
export function ThemeToggle({ variant = 'glass' }: { variant?: 'glass' | 'soft' }) {
  const { isDark, toggleMode, colors } = useAppTheme();
  const spin = useRef(new Animated.Value(0)).current;

  const onPress = () => {
    spin.setValue(0);
    Animated.timing(spin, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.back(1.4)),
      useNativeDriver: native,
    }).start();
    toggleMode();
  };

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const glass = variant === 'glass';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={[styles.toggle, { backgroundColor: glass ? 'rgba(255,255,255,0.2)' : colors.primarySoft }]}
    >
      <Animated.View style={{ transform: [{ rotate }] }}>
        <MaterialCommunityIcons
          name={isDark ? 'weather-night' : 'weather-sunny'}
          size={22}
          color={glass ? '#FFFFFF' : colors.primary}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  orb: { position: 'absolute', width: 220, height: 220, borderRadius: 110 },
  toggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
