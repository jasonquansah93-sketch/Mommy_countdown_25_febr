/**
 * ScreenBackground — free-tier warm base layer.
 *
 * Renders a clearly visible two-stop vertical gradient derived from the active
 * theme: white (top) → blended accent color (bottom). The result is a warm,
 * elegant tint that is immediately perceptible without being distracting.
 *
 * Also applies a subtle fade-in mount animation (200ms) that respects
 * the system Reduce Motion preference.
 *
 * RULE: Never use GRADIENT.cinematic here. Premium cinematic is paywall/ambient only.
 */
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDesign } from '../../context/DesignContext';
import { GRADIENT } from '../../constants/tokens';
import { useReducedMotion } from '../../utils/motion';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function ScreenBackground({ children, style }: Props) {
  const { colors } = useDesign();
  const reducedMotion = useReducedMotion();

  const [top, bottom] = GRADIENT.warmBase(colors.surface, colors.accent);

  // Calm slide-fade on mount: 320ms, intentional, not bouncy
  const opacity = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;
  const translateY = useRef(new Animated.Value(reducedMotion ? 0 : 6)).current;

  useEffect(() => {
    if (reducedMotion) return;
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 320,
        useNativeDriver: true,
      }),
    ]).start();
  }, [reducedMotion]);

  return (
    <Animated.View style={[styles.root, { opacity, transform: [{ translateY }] }, style]}>
      <LinearGradient
        colors={[top, bottom]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
