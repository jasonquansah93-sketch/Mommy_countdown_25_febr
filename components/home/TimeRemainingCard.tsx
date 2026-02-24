/**
 * Editorial time stat — no card, no box, no border.
 * The large number sits directly on the ScreenBackground warm gradient,
 * feeling like a magazine spread rather than a UI widget.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProfile } from '../../context/ProfileContext';
import { useDesign } from '../../context/DesignContext';
import { getDaysRemaining } from '../../utils/date';
import { SPACING } from '../../constants/tokens';

export default function TimeRemainingCard() {
  const { profile } = useProfile();
  const { colors } = useDesign();
  const countdownStarted = profile.countdownStarted === true;
  const daysLeft = getDaysRemaining(profile.dueDate);

  return (
    <View style={[styles.container, { borderTopColor: colors.accent }]}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        TIME REMAINING
      </Text>
      {countdownStarted ? (
        <View style={styles.statRow}>
          <Text style={[styles.number, { color: colors.text }]}>{daysLeft}</Text>
          <Text style={[styles.unit, { color: colors.primary }]}>days</Text>
        </View>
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
