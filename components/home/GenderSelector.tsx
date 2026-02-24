import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useProfile } from '../../context/ProfileContext';
import { useDesign } from '../../context/DesignContext';
import { SHADOW, RADIUS, SPACING } from '../../constants/tokens';

const GENDERS: {
  key: 'boy' | 'girl' | 'surprise';
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  selectedBorder: string;
  selectedBg: string;
}[] = [
  { key: 'boy', label: 'BOY', icon: 'male', selectedBorder: '#4FC3F7', selectedBg: '#E3F2FD' },
  { key: 'girl', label: 'GIRL', icon: 'female', selectedBorder: '#E91E8C', selectedBg: '#FCE4EC' },
  { key: 'surprise', label: 'SURPRISE', icon: 'gift', selectedBorder: '#E91E8C', selectedBg: '#FCE4EC' },
];

export default function GenderSelector() {
  const { profile, updateProfile } = useProfile();
  const { colors } = useDesign();
  const selected = profile.gender ?? 'surprise';

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.accent }]}>
      <Text style={[styles.title, { color: colors.text }]}>IT'S A...</Text>
      <View style={styles.row}>
        {GENDERS.map((g) => {
          const isSelected = selected === g.key;
          return (
            <TouchableOpacity
              key={g.key}
              style={[
                styles.option,
                {
                  borderColor: isSelected ? g.selectedBorder : colors.accent,
                  backgroundColor: isSelected ? g.selectedBg : colors.background,
                  borderWidth: isSelected ? 2.5 : 1.5,
                },
                isSelected && {
                  shadowColor: g.selectedBorder,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.25,
                  shadowRadius: 8,
                  elevation: 4,
                },
              ]}
              onPress={() => updateProfile({ gender: g.key })}
              activeOpacity={0.7}
            >
              <Ionicons
                name={g.icon}
                size={30}
                color={isSelected ? g.selectedBorder : colors.textSecondary}
              />
              <Text
                style={[
                  styles.optionLabel,
                  { color: isSelected ? g.selectedBorder : colors.textSecondary },
                ]}
              >
                {g.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.screenH,
    marginTop: SPACING.cardGap,
    borderRadius: RADIUS.card,
    padding: SPACING.cardPad,
    borderWidth: 1,
    ...SHADOW.card,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderRadius: RADIUS.inner,
    marginHorizontal: 4,
  },
  optionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 8,
  },
});
