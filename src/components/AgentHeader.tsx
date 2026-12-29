import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { getName } from '../session';
import colors from '../theme/colors';

type RootNav = NativeStackNavigationProp<RootStackParamList>;

function initials(name: string): string {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function AgentHeader() {
  const navigation = useNavigation<RootNav>();
  const name = getName();
  const displayName = name || 'Srinivas Rao';

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(displayName)}</Text>
        </View>
        <View>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.verified}> ✓</Text>
          </View>
          <Text style={styles.sub}>Verified agent · 3 groups</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.badge}
        onPress={() => navigation.navigate('Main')}
        activeOpacity={0.7}>
        <Text style={styles.badgeText}>Agent ∨</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cardSelected,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: colors.accent, fontSize: 14, fontWeight: '700' },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  name: { color: colors.text, fontSize: 15, fontWeight: '600' },
  verified: { color: colors.accent, fontSize: 14, fontWeight: '700' },
  sub: { color: colors.textSub, fontSize: 12, marginTop: 1 },
  badge: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: { color: colors.text, fontSize: 13 },
});
