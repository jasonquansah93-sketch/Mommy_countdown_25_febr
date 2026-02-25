/**
 * TimeRemainingCard — editorial hero stat with subtle levitation loop.
 *
 * The large day count softly floats up 8px and back, like it's breathing.
 * Loop: 0 → -8px over 2200ms, then -8px → 0 over 2200ms, repeat.
 * The easing (sin) makes it feel organic and alive, not mechanical.
 *
 * Respects system Reduce Motion: static when enabled.
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useProfile } from '../../context/ProfileContext';
import { useDesign } from '../../context/DesignContext';
import { getDaysRemaining } from '../../utils/date';
import { SPACING } from '../../constants/tokens';
import { useReducedMotion } from '../../utils/motion';

const FLOAT_AMPLITUDE = 8;
const FLOAT_DURATION = 2200;

export default function TimeRemainingCard() {
  const { profile } = useProfile();
  const { colors } = useDesign();
  const reducedMotion = useReducedMotion();
  const countdownStarted = profile.countdownStarted === true;
  const daysLeft = getDaysRemaining(profile.dueDate);

  const floatY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reducedMotion) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, {
          toValue: -FLOAT_AMPLITUDE,
          duration: FLOAT_DURATION,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: 0,
          duration: FLOAT_DURATION,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [reducedMotion]);

  return (
    <View style={[styles.container, { borderTopColor: colors.accent }]}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        TIME REMAINING
      </Text>
      {countdownStarted ? (
        <Animated.View
          style={[styles.statRow, { transform: [{ translateY: floatY }] }]}
        >
          <Text style={[styles.number, { color: colors.text }]}>{daysLeft}</Text>
          <Text style={[styles.unit, { color: colors.primary }]}>days</Text>
        </Animated.View>
      ) : (
        <View style={styles.statRow}>
          <Text style={[styles.numberMuted, { color: colors.accent }]}>—</Text>
          <Text style={[styles.unitMuted, { color: colors.textSecondary }]}>
            Start countdown to see
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.screenH,
    marginTop: 32,
    paddingTop: 28,
    borderTopWidth: 1,
    /** Reserve vertical space so sibling components don't shift during float */
    paddingBottom: FLOAT_AMPLITUDE + 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  number: {
    fontSize: 96,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    lineHeight: 96,
    letterSpacing: -4,
  },
  unit: {
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 0.5,
    marginBottom: 10,
    textTransform: 'lowercase',
  },
  numberMuted: {
    fontSize: 96,
    fontWeight: '200',
    lineHeight: 96,
  },
  unitMuted: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 14,
    maxWidth: 140,
    lineHeight: 20,
  },
});
