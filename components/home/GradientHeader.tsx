import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDesign } from '../../context/DesignContext';
import { useRouter } from 'expo-router';

export default function GradientHeader() {
  const { colors } = useDesign();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={[colors.primary, colors.secondary, colors.secondary + 'CC']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.container, { paddingTop: insets.top + 12 }]}
      >
        <View style={styles.left}>
          <View style={styles.heartCircle}>
            <Ionicons name="heart" size={20} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.brand}>
              <Text style={styles.brandBold}>MOMMY</Text>
              <Text style={styles.brandLight}>COUNT</Text>
            </Text>
            <Text style={styles.brandTagline}>Your pregnancy companion</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.gearCircle}
          onPress={() => router.push('/(tabs)/profile')}
          activeOpacity={0.7}
        >
          <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Soft fade-out shadow below header for visual depth */}
      <LinearGradient
        colors={[colors.primary + '28', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.headerShadow}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 1,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  headerShadow: {
    height: 16,
    marginTop: -1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heartCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  brand: {
    fontSize: 22,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  brandBold: {
    fontWeight: '900',
  },
  brandLight: {
    fontWeight: '300',
  },
  brandTagline: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.3,
    marginTop: 1,
  },
  gearCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
});
