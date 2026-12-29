import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import colors from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Role'>;
};

const ROLES = [
  {
    id: 'member',
    title: 'I pay into chits',
    description:
      'Track your months, receipts and dividends across every group you\'re in.',
  },
  {
    id: 'agent',
    title: 'I run chit groups',
    description:
      'Collect, run auctions, broadcast and export month-end reports.',
  },
  {
    id: 'both',
    title: 'Both',
    description:
      'A role switcher sits in the header — one tap swaps the whole app.',
  },
];

export default function RoleScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<'member' | 'agent' | 'both' | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>How do you use chits?</Text>
        <Text style={styles.subtitle}>
          You can add the other role later from Profile — same account, same number.
        </Text>

        <View style={styles.list}>
          {ROLES.map(role => (
            <TouchableOpacity
              key={role.id}
              style={[styles.card, selected === role.id && styles.cardSelected]}
              onPress={() => setSelected(role.id as 'member' | 'agent' | 'both')}
              activeOpacity={0.7}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleDesc}>{role.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={() => selected && navigation.navigate('PIN', { role: selected })}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSub,
    marginBottom: 32,
    lineHeight: 20,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardSelected: {
    backgroundColor: colors.cardSelected,
    borderColor: colors.borderAccent,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  roleDesc: {
    fontSize: 13,
    color: colors.textSub,
    lineHeight: 18,
  },
  footer: {
    padding: 24,
  },
  button: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '600',
  },
});
