import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { getSession } from '../session';
import colors from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

export default function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const session = getSession();
      if (session) {
        navigation.reset({ index: 0, routes: [{ name: session.role === 'agent' ? 'AgentMain' : 'Main' }] });
      } else {
        navigation.replace('Language');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <View style={styles.logoDot} />
        </View>
        <Text style={styles.appName}>ChittyConnect</Text>
        <Text style={styles.tagline}>Your chit, transparently</Text>
        <Text style={styles.taglineTe}>మీ చిట్, పారదర్శకంగా</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBox: {
    width: 84,
    height: 84,
    borderRadius: 22,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent,
  },
  appName: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 15,
    color: colors.textSub,
    marginBottom: 6,
  },
  taglineTe: {
    fontSize: 14,
    color: colors.textSub,
  },
});
