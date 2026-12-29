import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { saveSession } from '../session';
import colors from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'PIN'>;
  route: RouteProp<RootStackParamList, 'PIN'>;
};

const KEYPAD = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', '⌫'],
];

export default function PINScreen({ navigation, route }: Props) {
  const [pin, setPin] = useState('');
  const [useFingerprint, setUseFingerprint] = useState(true);
  const { role } = route.params;

  const handleKey = (key: string) => {
    if (key === '⌫') {
      setPin(p => p.slice(0, -1));
    } else if (key !== '' && pin.length < 4) {
      const next = pin + key;
      setPin(next);
      if (next.length === 4) {
        saveSession(role);
        const dest = role === 'agent' ? 'AgentMain' : 'Main';
        // reset clears the entire onboarding stack — back gesture returns nothing
        setTimeout(() => navigation.reset({ index: 0, routes: [{ name: dest }] }), 300);
      }
    }
  };


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Set a 4-digit PIN</Text>
        <Text style={styles.subtitle}>
          This app shows money balances, so it locks itself after 5 minutes.
        </Text>

        <View style={styles.dots}>
          {[0, 1, 2, 3].map(i => (
            <View
              key={i}
              style={[styles.dot, i < pin.length && styles.dotFilled]}
            />
          ))}
        </View>

        <View style={styles.fingerprintRow}>
          <Text style={styles.fingerprintIcon}>◉</Text>
          <Text style={styles.fingerprintLabel}>Also use fingerprint</Text>
          <Switch
            value={useFingerprint}
            onValueChange={setUseFingerprint}
            trackColor={{ false: colors.border, true: colors.accent }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <View style={styles.keypad}>
        {KEYPAD.map((row, ri) => (
          <View key={ri} style={styles.keyRow}>
            {row.map((key, ki) => (
              <TouchableOpacity
                key={ki}
                style={[styles.key, key === '' && styles.keyEmpty]}
                onPress={() => handleKey(key)}
                disabled={key === ''}
                activeOpacity={0.6}>
                <Text style={styles.keyText}>{key}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1, padding: 24, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: colors.textSub, marginBottom: 40, lineHeight: 20 },
  dots: { flexDirection: 'row', gap: 16, justifyContent: 'center', marginBottom: 32 },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.borderAccent,
    backgroundColor: 'transparent',
  },
  dotFilled: { backgroundColor: colors.accent, borderColor: colors.accent },
  fingerprintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  fingerprintIcon: { fontSize: 22, color: colors.textSub },
  fingerprintLabel: { flex: 1, fontSize: 15, color: colors.text },
  keypad: { paddingHorizontal: 16, paddingBottom: 8, gap: 8 },
  keyRow: { flexDirection: 'row', gap: 8 },
  key: {
    flex: 1,
    paddingVertical: 20,
    backgroundColor: colors.card,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: { backgroundColor: 'transparent' },
  keyText: { fontSize: 22, fontWeight: '500', color: colors.text },
});
