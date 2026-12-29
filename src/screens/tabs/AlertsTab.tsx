import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import colors from '../../theme/colors';

interface AlertItem {
  id: string;
  dotColor: string;
  title: string;
  body: string;
  time: string;
  isError?: boolean;
}

const ALERTS: AlertItem[] = [
  {
    id: '1',
    dotColor: colors.accent,
    title: 'Auction opens today, 6:00 pm',
    body: 'KPHB 1L Chit · Month 8. Place your bid from the Auctions tab.',
    time: '2h ago',
  },
  {
    id: '2',
    dotColor: '#E07050',
    title: 'Miyapur 5L Chit is overdue',
    body: '₹20,000 was due on Sep 1. Tap to pay by UPI.',
    time: 'Yesterday',
    isError: true,
  },
  {
    id: '3',
    dotColor: colors.border,
    title: 'Meeting tomorrow 6 pm',
    body: 'Broadcast from Srinivas Rao to KPHB 1L Chit members.',
    time: '2 days ago',
  },
  {
    id: '4',
    dotColor: colors.accent,
    title: 'Month 7 ledger entry posted',
    body: 'Payout released to Member #12. Your dividend ₹410 credited.',
    time: 'Aug 8',
  },
];

export default function AlertsTab() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Notifications</Text>
        <View style={styles.list}>
          {ALERTS.map(alert => (
            <TouchableOpacity
              key={alert.id}
              style={[styles.card, alert.isError && styles.cardError]}
              activeOpacity={0.7}>
              <View style={[styles.dot, { backgroundColor: alert.dotColor }]} />
              <View style={styles.body}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.alertBody}>{alert.body}</Text>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  list: { gap: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardError: {
    backgroundColor: '#251515',
    borderColor: '#4A2020',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
  },
  body: { flex: 1, gap: 4 },
  alertTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
  alertBody: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
  alertTime: { color: colors.textSub, fontSize: 12, marginTop: 2 },
});
