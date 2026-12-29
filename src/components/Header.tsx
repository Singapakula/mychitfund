import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { getName, getPhone, maskedPhone } from '../session';
import colors from '../theme/colors';

type RootNav = NativeStackNavigationProp<RootStackParamList>;

function initials(name: string): string {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function Header() {
  const navigation = useNavigation<RootNav>();
  const name = getName();
  const phone = maskedPhone(getPhone());

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(name || 'RK')}</Text>
        </View>
        <View>
          <Text style={styles.name}>{name || 'Ravi Kumar'}</Text>
          <Text style={styles.phone}>{phone || '+91 98490 •••• 12'}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.badge}
        onPress={() => navigation.navigate('AgentMain')}
        activeOpacity={0.7}>
        <Text style={styles.badgeText}>Customer ∨</Text>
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
  name: { color: colors.text, fontSize: 15, fontWeight: '600' },
  phone: { color: colors.textSub, fontSize: 12, marginTop: 1 },
  badge: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: { color: colors.text, fontSize: 13 },
});
