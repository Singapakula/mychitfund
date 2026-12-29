import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { getSession, setPendingPhone } from '../session';
import colors from '../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'PhoneOTP'>;
};

export default function PhoneOTPScreen({ navigation }: Props) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [resendSeconds, setResendSeconds] = useState(24);
  const otpInputRef = useRef<any>(null);

  useEffect(() => {
    if (step !== 'otp') return;
    if (resendSeconds === 0) return;
    const timer = setTimeout(() => setResendSeconds(s => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [step, resendSeconds]);

  const handleSendOTP = () => {
    if (phone.length < 10) return;
    setStep('otp');
    setResendSeconds(24);
    setTimeout(() => otpInputRef.current?.focus(), 300);
  };

  const goAfterOTP = () => {
    setPendingPhone(phone);
    const session = getSession();
    if (session) {
      // Returning user — reset stack so back is impossible
      navigation.reset({ index: 0, routes: [{ name: session.role === 'agent' ? 'AgentMain' : 'Main' }] });
    } else {
      // New user — collect details
      navigation.navigate('UserDetails');
    }
  };

  const handleOTPChange = (value: string) => {
    setOtp(value);
    if (value.length === 6) {
      goAfterOTP();
    }
  };

  if (step === 'phone') {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Text style={styles.title}>Enter your number</Text>
          <Text style={styles.subtitle}>
            No password, no signup form — your number is your account.
          </Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryText}>🇮🇳 +91</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              placeholder="98490 12345"
              placeholderTextColor={colors.textSub}
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
              autoFocus
            />
          </View>
        </KeyboardAvoidingView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.button, phone.length < 10 && styles.buttonDisabled]}
            onPress={handleSendOTP}
            activeOpacity={0.8}>
            <Text style={styles.buttonText}>Send OTP</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const digits = otp.padEnd(6, ' ').split('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Enter the 6-digit code</Text>
        <Text style={styles.subtitle}>
          Sent to +91 {phone}. No password, no signup form — your number is your account.
        </Text>

        <TouchableOpacity
          style={styles.otpRow}
          onPress={() => otpInputRef.current?.focus()}
          activeOpacity={1}>
          {digits.map((digit, i) => (
            <View
              key={i}
              style={[styles.otpBox, i < otp.length && styles.otpBoxFilled]}>
              <Text style={styles.otpDigit}>{digit.trim()}</Text>
            </View>
          ))}
        </TouchableOpacity>

        <TextInput
          ref={otpInputRef}
          style={styles.hiddenInput}
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={handleOTPChange}
        />

        <View style={styles.otpMeta}>
          <Text style={styles.resendText}>
            {resendSeconds > 0 ? `Resend in 0:${String(resendSeconds).padStart(2, '0')}` : 'Resend OTP'}
          </Text>
          <TouchableOpacity onPress={() => setStep('phone')}>
            <Text style={styles.changeNumber}>Change number</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>✉️</Text>
          <Text style={styles.infoText}>
            Srinivas Rao already added this number to{' '}
            <Text style={styles.infoChit}>KPHB 1L Chit</Text>. It attaches to your
            account the moment you log in.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, otp.length < 6 && styles.buttonDisabled]}
          onPress={goAfterOTP}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>Verify & continue</Text>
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
  phoneRow: {
    flexDirection: 'row',
    gap: 12,
  },
  countryCode: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  countryText: {
    color: colors.text,
    fontSize: 15,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  otpBox: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFilled: {
    borderColor: colors.accent,
  },
  otpDigit: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 0,
    height: 0,
  },
  otpMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  resendText: {
    fontSize: 14,
    color: colors.textSub,
  },
  changeNumber: {
    fontSize: 14,
    color: colors.accent,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 16,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSub,
    lineHeight: 18,
  },
  infoChit: {
    color: colors.text,
    fontWeight: '600',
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
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
