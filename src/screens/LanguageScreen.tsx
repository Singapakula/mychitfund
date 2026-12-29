import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import colors from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Language'>;
};

const LANGUAGES = [
  { id: 'te', label: 'తెలుగు', sublabel: 'Telugu' },
  { id: 'en', label: 'English', sublabel: 'English' },
  { id: 'hi', label: 'हिंदी', sublabel: 'Hindi' },
];

export default function LanguageScreen({ navigation }: Props) {
  const [selected, setSelected] = useState('te');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Choose your language</Text>
        <Text style={styles.subtitle}>
          Receipts and reminders will be sent in this language too.
        </Text>

        <View style={styles.list}>
          {LANGUAGES.map(lang => (
            <TouchableOpacity
              key={lang.id}
              style={[styles.card, selected === lang.id && styles.cardSelected]}
              onPress={() => setSelected(lang.id)}
              activeOpacity={0.7}>
              <View>
                <Text style={styles.langLabel}>{lang.label}</Text>
                <Text style={styles.langSub}>{lang.sublabel}</Text>
              </View>
              {selected === lang.id && (
                <Text style={styles.check}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('PhoneOTP')}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>కొనసాగించు · Continue</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardSelected: {
    backgroundColor: colors.cardSelected,
    borderColor: colors.borderAccent,
  },
  langLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  langSub: {
    fontSize: 13,
    color: colors.textSub,
  },
  check: {
    fontSize: 18,
    color: colors.accent,
    fontWeight: '700',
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
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
