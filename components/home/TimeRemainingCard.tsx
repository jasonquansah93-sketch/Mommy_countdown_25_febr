import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProfile } from '../../context/ProfileContext';
import { useDesign } from '../../context/DesignContext';
import { getDaysRemaining } from '../../utils/date';
import { SHADOW, RADIUS, SPACING } from '../../constants/tokens';

export default function TimeRemainingCard() {
  const { profile } = useProfile();
  const { colors } = useDesign();
  const countdownStarted = profile.countdownStarted === true;
  const daysLeft = getDaysRemaining(profile.dueDate);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.accent,
        },
      ]}
    >
      <Text style={[styles.label, { color: colors.textSecondary }]}>TIME REMAINING</Text>
      {countdownStarted ? (
        <>
          <Text style={[styles.number, { color: colors.primary }]}>{daysLeft}</Text>
          <Text style={[styles.unit, { color: colors.text }]}>DAYS</Text>
          <View style={[styles.accentBar, { backgroundColor: colors.primary }]} />
        </>
      ) : (
        <>
          <Text style={[styles.placeholder, { color: colors.accent }]}>--</Text>
          <Text style={[styles.placeholderHint, { color: colors.textSecondary }]}>
            Start your countdown to see
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.screenH,
    marginTop: 16,
    borderRadius: RADIUS.card,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    ...SHADOW.elevated,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  number: {
    fontSize: 88,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    lineHeight: 96,
    letterSpacing: -2,
  },
  unit: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 4,
  },
  accentBar: {
    width: 40,
    height: 3,
    borderRadius: 2,
    marginTop: 16,
    opacity: 0.5,
  },
  placeholder: {
    fontSize: 88,
    fontWeight: '900',
    lineHeight: 96,
    opacity: 0.3,
  },
  placeholderHint: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
});
