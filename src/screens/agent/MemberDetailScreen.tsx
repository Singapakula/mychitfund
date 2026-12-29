import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { GroupsStackParamList } from '../../navigation/GroupsStack';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

type Nav = NativeStackNavigationProp<GroupsStackParamList>;
type Route = RouteProp<GroupsStackParamList, 'MemberDetail'>;

type MonthStatus = 'paid' | 'late' | 'due' | 'future';

const MONTHS: { label: string; status: MonthStatus }[] = [
  { label: 'Feb', status: 'paid' },
  { label: 'Mar', status: 'paid' },
  { label: 'Apr', status: 'paid' },
  { label: 'May', status: 'paid' },
  { label: 'Jun', status: 'paid' },
  { label: 'Jul', status: 'paid' },
  { label: 'Aug', status: 'late' },
  { label: 'Sep', status: 'due' },
  { label: 'Oct', status: 'future' },
  { label: 'Nov', status: 'future' },
];

const MONTH_STYLE: Record<MonthStatus, { bg: string; borderColor?: string; labelColor: string; subColor: string }> = {
  paid:   { bg: '#1A3320', labelColor: '#4CAF50', subColor: '#4CAF50' },
  late:   { bg: '#2A2010', labelColor: colors.text, subColor: '#D4A017' },
  due:    { bg: colors.cardSelected, borderColor: colors.accent, labelColor: colors.text, subColor: colors.accent },
  future: { bg: colors.card, labelColor: colors.textSub, subColor: colors.textSub },
};

const HISTORY = [
  { icon: '📱', title: 'August · UPI, auto-confirmed', sub: 'Aug 3, 8:41 am · receipt sent', amount: '₹5,000' },
  { icon: '👋', title: 'July · cash, marked by you',   sub: 'Jul 6, 6:12 pm · 1 day late',   amount: '₹5,000' },
  { icon: '📱', title: 'June · UPI, auto-confirmed',   sub: 'Jun 2, 11:05 am · receipt sent', amount: '₹5,000' },
];

export default function MemberDetailScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { name, initials } = route.params;

  const firstName = name.split(' ')[0];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Page header */}
        <View style={styles.pageHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.pageTitle}>{name}</Text>
            <Text style={styles.pageSub}>KPHB 1L Chit · joined Feb 2026</Text>
          </View>
          <TouchableOpacity style={styles.phoneBtn} activeOpacity={0.8}>
            <Text style={styles.phoneBtnText}>✆</Text>
          </TouchableOpacity>
        </View>

        {/* Collected card */}
        <View style={styles.collectedCard}>
          <Text style={styles.collectedLabel}>Collected from {firstName}</Text>
          <View style={styles.collectedRow}>
            <Text style={styles.collectedAmount}>₹35,000</Text>
            <View style={styles.stillTocome}>
              <Text style={styles.stillLabel}>Still to come</Text>
              <Text style={styles.stillAmount}>₹65,000</Text>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '35%' }]} />
          </View>
          <View style={styles.collectedMeta}>
            <Text style={styles.metaText}>7 of 20 months paid</Text>
            <Text style={styles.metaText}>never missed twice in a row</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>By UPI</Text>
            <Text style={styles.statValue}>4 months</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>By cash</Text>
            <Text style={styles.statValue}>3 months</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Avg. delay</Text>
            <Text style={styles.statValue}>1.4 days</Text>
          </View>
        </View>

        {/* Month by month grid */}
        <Text style={styles.sectionLabel}>MONTH BY MONTH</Text>
        <View style={styles.monthGrid}>
          {MONTHS.map((m) => {
            const s = MONTH_STYLE[m.status];
            return (
              <View
                key={m.label}
                style={[
                  styles.monthCell,
                  { backgroundColor: s.bg },
                  s.borderColor && { borderColor: s.borderColor, borderWidth: 1 },
                ]}>
                <Text style={[styles.monthLabel, { color: s.labelColor }]}>{m.label}</Text>
                <Text style={[styles.monthSub, { color: s.subColor }]}>
                  {m.status === 'future' ? '—' : m.status}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Payment history */}
        {HISTORY.map((h, i) => (
          <View
            key={i}
            style={[styles.historyRow, i < HISTORY.length - 1 && styles.historyBorder]}>
            <Text style={styles.historyIcon}>{h.icon}</Text>
            <View style={styles.historyInfo}>
              <Text style={styles.historyTitle}>{h.title}</Text>
              <Text style={styles.historySub}>{h.sub}</Text>
            </View>
            <Text style={styles.historyAmount}>{h.amount}</Text>
          </View>
        ))}

        {/* Private note */}
        <View style={styles.noteCard}>
          <Text style={styles.noteLabel}>PRIVATE NOTE</Text>
          <Text style={styles.noteText}>
            Works night shift — collect on Sundays or send the UPI link instead.
          </Text>
          <Text style={styles.noteCaption}>Only you can see this. Members never see agent notes.</Text>
        </View>

        {/* Bottom buttons */}
        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.statementBtn} activeOpacity={0.8}>
            <Text style={styles.statementBtnText}>Send full statement</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.flagBtn} activeOpacity={0.8}>
            <Text style={styles.flagBtnText}>Flag mismatch</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14 },

  pageHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { color: colors.text, fontSize: 18 },
  headerInfo: { flex: 1 },
  pageTitle: { color: colors.text, fontSize: 22, fontWeight: '700' },
  pageSub: { color: colors.textSub, fontSize: 12, marginTop: 2 },
  phoneBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneBtnText: { color: colors.accent, fontSize: 18 },

  collectedCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  collectedLabel: { color: colors.textSub, fontSize: 13 },
  collectedRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  collectedAmount: { color: colors.text, fontSize: 36, fontWeight: '700' },
  stillTocome: { alignItems: 'flex-end' },
  stillLabel: { color: colors.textSub, fontSize: 12 },
  stillAmount: { color: colors.text, fontSize: 16, fontWeight: '600' },
  progressTrack: { height: 6, backgroundColor: colors.border, borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: colors.accent, borderRadius: 3 },
  collectedMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  metaText: { color: colors.textSub, fontSize: 12 },

  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 4,
  },
  statLabel: { color: colors.textSub, fontSize: 12 },
  statValue: { color: colors.text, fontSize: 16, fontWeight: '700' },

  sectionLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },

  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  monthCell: {
    width: '18%',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    gap: 4,
    // 5 per row with gap: each ≈ 18% + gaps
    flexGrow: 1,
    flexBasis: '18%',
    maxWidth: '19%',
  },
  monthLabel: { fontSize: 13, fontWeight: '600' },
  monthSub: { fontSize: 11 },

  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  historyBorder: {},
  historyIcon: { fontSize: 20 },
  historyInfo: { flex: 1, gap: 2 },
  historyTitle: { color: colors.text, fontSize: 14, fontWeight: '500' },
  historySub: { color: colors.textSub, fontSize: 12 },
  historyAmount: { color: colors.text, fontSize: 14, fontWeight: '600' },

  noteCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  noteLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  noteText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  noteCaption: { color: colors.textSub, fontSize: 12, lineHeight: 17 },

  bottomRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  statementBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  statementBtnText: { color: colors.accent, fontSize: 14, fontWeight: '600' },
  flagBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  flagBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
});
