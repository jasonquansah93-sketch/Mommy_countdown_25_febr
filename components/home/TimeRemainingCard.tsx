/**
 * TimeRemainingCard — tap-to-switch stat with organic levitation loop.
 *
 * Tap anywhere on the stat to cycle through 5 display modes:
 *   days → weeks → hours → minutes → seconds → days ...
 *
 * The selected mode is persisted so it survives app restarts.
 * Large numbers (minutes/seconds) auto-scale font size to fit.
 *
 * The floating animation applies to all modes.
 * Respects system Reduce Motion.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import { useProfile } from '../../context/ProfileContext';
import { useDesign } from '../../context/DesignContext';
import { getDaysRemaining } from '../../utils/date';
import { SPACING } from '../../constants/tokens';
import { useReducedMotion } from '../../utils/motion';
import { loadJSON, saveJSON } from '../../utils/storage';

// ─── Mode config ─────────────────────────────────────────────────────────────

type TimeMode = 'days' | 'weeks' | 'hours' | 'minutes' | 'seconds';

const MODES: TimeMode[] = ['days', 'weeks', 'hours', 'minutes', 'seconds'];
const MODE_KEY = 'time_remaining_mode';

interface ModeDisplay {
  label: string;     // the overline label e.g. "TIME REMAINING"
  unit: string;      // the unit suffix e.g. "days"
  getValue: (daysLeft: number) => string;
  fontSize: number;  // hero number font size
}

const MODE_CONFIG: Record<TimeMode, ModeDisplay> = {
  days: {
    label: 'TIME REMAINING',
    unit: 'days',
    getValue: (d) => String(d),
    fontSize: 96,
  },
  weeks: {
    label: 'TIME REMAINING',
    unit: 'weeks',
    // Show whole weeks only — days shown as sub-unit in unit label
    getValue: (d) => String(Math.floor(d / 7)),
    fontSize: 96,
  },
  hours: {
    label: 'TIME REMAINING',
    unit: 'hours',
    getValue: (d) => String(d * 24).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    fontSize: 64,
  },
  minutes: {
    label: 'TIME REMAINING',
    unit: 'min',
    getValue: (d) => String(d * 24 * 60).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    fontSize: 48,
  },
  seconds: {
    label: 'TIME REMAINING',
    unit: 'sec',
    getValue: (d) =>
      String(d * 24 * 60 * 60).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    fontSize: 36,
  },
};

// ─── Animation constants ──────────────────────────────────────────────────────
const FLOAT_AMPLITUDE = 8;
const FLOAT_DURATION = 2200;

// ─── Component ───────────────────────────────────────────────────────────────

export default function TimeRemainingCard() {
  const { profile } = useProfile();
  const { colors } = useDesign();
  const reducedMotion = useReducedMotion();
  const countdownStarted = profile.countdownStarted === true;
  const daysLeft = getDaysRemaining(profile.dueDate);

  const [mode, setMode] = useState<TimeMode>('days');

  // Load persisted mode
  useEffect(() => {
    loadJSON<TimeMode>(MODE_KEY).then((saved) => {
      if (saved && MODES.includes(saved)) setMode(saved);
    });
  }, []);

  const cycleMode = () => {
    setMode((prev) => {
      const next = MODES[(MODES.indexOf(prev) + 1) % MODES.length];
      saveJSON(MODE_KEY, next);
      return next;
    });
  };

  // Floating animation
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

  const cfg = MODE_CONFIG[mode];
  const currentMode = MODES.indexOf(mode);
  const nextMode = MODES[(currentMode + 1) % MODES.length];

  return (
    <TouchableOpacity
      onPress={countdownStarted ? cycleMode : undefined}
      activeOpacity={countdownStarted ? 0.75 : 1}
      style={[styles.container, { borderTopColor: colors.accent }]}
    >
      {/* Overline label + tap hint */}
      <View style={styles.labelRow}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          {cfg.label}
        </Text>
        {countdownStarted && (
          <Text style={[styles.tapHint, { color: colors.primary }]}>
            tap · {nextMode}
          </Text>
        )}
      </View>

      {countdownStarted ? (
        <Animated.View
          style={[styles.statRow, { transform: [{ translateY: floatY }] }]}
        >
          <Text
            style={[
              styles.number,
              { color: colors.text, fontSize: cfg.fontSize,
                lineHeight: cfg.fontSize + 4 },
            ]}
          >
            {cfg.getValue(daysLeft)}
          </Text>
          <Text style={[styles.unit, { color: colors.primary }]}>
            {cfg.unit}
          </Text>
          {/* weeks: show remainder days as sub-label */}
          {mode === 'weeks' && daysLeft % 7 > 0 && (
            <Text style={[styles.weekRemainder, { color: colors.textSecondary }]}>
              +{daysLeft % 7}d
            </Text>
          )}
        </Animated.View>
      ) : (
        <View style={styles.statRow}>
          <Text style={[styles.numberMuted, { color: colors.accent }]}>—</Text>
          <Text style={[styles.unitMuted, { color: colors.textSecondary }]}>
            Start countdown to see
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.screenH,
    marginTop: 32,
    paddingTop: 24,
    paddingBottom: FLOAT_AMPLITUDE + 12,
    borderTopWidth: 1,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  tapHint: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'lowercase',
    opacity: 0.8,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  number: {
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
  },
  unit: {
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 0.5,
    marginBottom: 10,
    textTransform: 'lowercase',
  },
  weekRemainder: {
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 12,
  },
  numberMuted: {
    fontSize: 96,
    fontWeight: '200',
    lineHeight: 100,
  },
  unitMuted: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 14,
    maxWidth: 140,
    lineHeight: 20,
  },
});
