import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/HomeStack';
import Header from '../../components/Header';
import colors from '../../theme/colors';

type HomeNav = NativeStackNavigationProp<HomeStackParamList>;

const STATUS_DUE = '#D4A017';
const STATUS_OVERDUE = '#E05555';

function MonthRing({ current, total, color }: { current: number; total: number; color: string }) {
  return (
    <View style={[ring.circle, { borderColor: color }]}>
      <Text style={ring.num}>{current}</Text>
      <Text style={ring.of}>of {total}</Text>
    </View>
  );
}

const ring = StyleSheet.create({
  circle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  num: { color: colors.text, fontSize: 18, fontWeight: '700', lineHeight: 22 },
  of: { color: colors.textSub, fontSize: 10 },
});

interface ChitCardProps {
  name: string;
  subtitle: string;
  agent: string;
  month: number;
  total: number;
  status: string;
  statusColor: string;
  monthly: string;
  paid: string;
}

function ChitCard({ name, subtitle, agent, month, total, status, statusColor, monthly, paid }: ChitCardProps) {
  const navigation = useNavigation<HomeNav>();

  return (
    <TouchableOpacity
      style={card.container}
      onPress={() => navigation.navigate('ChitDetail', { name, subtitle })}
      activeOpacity={0.8}>
      <View style={card.top}>
        <MonthRing current={month} total={total} color={statusColor} />
        <View style={card.info}>
          <Text style={card.name}>{name}</Text>
          <View style={card.agentRow}>
            <Text style={card.agent}>{agent}</Text>
            <Text style={card.check}> ✓</Text>
          </View>
          <View style={card.statusRow}>
            <View style={[card.pill, { borderColor: statusColor }]}>
              <Text style={[card.pillText, { color: statusColor }]}>{status}</Text>
            </View>
            <Text style={card.monthly}>{monthly}</Text>
          </View>
        </View>
      </View>
      <View style={card.divider} />
      <View style={card.bottom}>
        <Text style={card.paidLabel}>Total paid so far</Text>
        <Text style={card.paidAmount}>{paid}</Text>
      </View>
    </TouchableOpacity>
  );
}

const card = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  top: { flexDirection: 'row', gap: 14 },
  info: { flex: 1, gap: 5 },
  name: { color: colors.text, fontSize: 16, fontWeight: '600' },
  agentRow: { flexDirection: 'row', alignItems: 'center' },
  agent: { color: colors.textSub, fontSize: 13 },
  check: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pill: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  pillText: { fontSize: 12, fontWeight: '500' },
  monthly: { color: colors.textSub, fontSize: 13 },
  divider: { height: 1, backgroundColor: colors.border },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  paidLabel: { color: colors.textSub, fontSize: 13 },
  paidAmount: { color: colors.text, fontSize: 17, fontWeight: '700' },
});

export default function HomeTab() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Overdue banner */}
        <TouchableOpacity style={styles.banner} activeOpacity={0.8}>
          <View style={styles.bannerDot} />
          <Text style={styles.bannerText}>
            Miyapur 5L Chit is overdue by 4 days — ₹20,000
          </Text>
          <Text style={styles.bannerArrow}>›</Text>
        </TouchableOpacity>

        {/* Section header */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>My chits</Text>
          <Text style={styles.sectionMeta}>2 active · 1 completed</Text>
        </View>

        <ChitCard
          name="KPHB 1L Chit"
          subtitle="Month 8 of 20 · ₹1,00,000 chit"
          agent="Srinivas Rao"
          month={8}
          total={20}
          status="Due in 3 days"
          statusColor={STATUS_DUE}
          monthly="₹5,000/mo"
          paid="₹35,000"
        />
        <ChitCard
          name="Miyapur 5L Chit"
          subtitle="Month 3 of 25 · ₹5,00,000 chit"
          agent="Lakshmi Devi"
          month={3}
          total={25}
          status="Overdue 4 days"
          statusColor={STATUS_OVERDUE}
          monthly="₹20,000/mo"
          paid="₹40,000"
        />

        {/* Join button */}
        <TouchableOpacity style={styles.joinBtn} activeOpacity={0.7}>
          <Text style={styles.joinText}>+  Join a chit · scan agent's QR</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#251515',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4A2020',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  bannerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E07050' },
  bannerText: { flex: 1, color: colors.text, fontSize: 14 },
  bannerArrow: { color: colors.textSub, fontSize: 20 },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionTitle: { color: colors.text, fontSize: 20, fontWeight: '700' },
  sectionMeta: { color: colors.textSub, fontSize: 13 },
  joinBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  joinText: { color: colors.textSub, fontSize: 14 },
});
