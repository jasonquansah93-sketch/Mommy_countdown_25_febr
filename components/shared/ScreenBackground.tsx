/**
 * ScreenBackground — free-tier warm base layer.
 *
 * Wraps the root of every tab screen with a subtle two-stop vertical gradient
 * derived from the active theme's background color. Replaces flat
 * `backgroundColor: colors.background` roots.
 *
 * RULE: Never use GRADIENT.cinematic here. That is Premium-only.
 */
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDesign } from '../../context/DesignContext';
import { GRADIENT } from '../../constants/tokens';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function ScreenBackground({ children, style }: Props) {
  const { colors } = useDesign();
  const [top, bottom] = GRADIENT.warmBase(colors.background);

  return (
    <LinearGradient
      colors={[top, bottom]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[styles.root, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
