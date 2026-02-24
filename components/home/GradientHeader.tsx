/**
 * Editorial minimal header — no gradient, no app-bar feel.
 * Blends with the warm ivory ScreenBackground.
 * The brand reads as a refined masthead, not a utility toolbar.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDesign } from '../../context/DesignContext';
import { useRouter } from 'expo-router';

export default function GradientHeader() {
  const { colors } = useDesign();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 10,
          backgroundColor: colors.surface,
          borderBottomColor: colors.accent,
        },
      ]}
    >
      <View style={styles.left}>
        <View style={[styles.heartDot, { backgroundColor: colors.primary }]}>
          <Ionicons name="heart" size={14} color="#FFFFFF" />
        </View>
        <Text style={[styles.brand, { color: colors.text }]}>
          <Text style={styles.brandBold}>Mommy</Text>
          <Text style={[styles.brandLight, { color: colors.primary }]}>Count</Text>
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.gearBtn, { borderColor: colors.accent }]}
        onPress={() => router.push('/(tabs)/profile')}
        activeOpacity={0.7}
      >
        <Ionicons name="settings-outline" size={18} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heartDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 22,
    letterSpacing: -0.3,
  },
  brandBold: {
    fontWeight: '800',
  },
  brandLight: {
    fontWeight: '400',
  },
  gearBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
