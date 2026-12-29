import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

const SPARKLINE = [55, 58, 54, 62, 65, 70, 75, 80, 88, 94];
const MAX_H = 52;

const GROUPS = [
  { name: 'KPHB 1L Chit', sub: '20 members · month 8 · ₹1L', pct: 70, statusLabel: 'Auction live', statusColor: '#D4A017', ringColor: '#D4A017' },
  { name: 'Nizampet 2L Chit', sub: '20 members · month 14 · ₹2L', pct: 95, statusLabel: 'On track', statusColor: '#4CAF50', ringColor: '#4CAF50' },
  { name: 'Bachupally 50k Chit', sub: '10 members · month 2 · ₹50k', pct: 40, statusLabel: '4 overdue', statusColor: '#E05555', ringColor: '#E05555' },
];

export default function DashboardTab() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Collected this month card */}
        <View style={styles.collectedCard}>
          <Text style={styles.collectedLabel}>Collected this month</Text>
          <View style={styles.collectedRow}>
            <Text style={styles.collectedAmount}>₹3.30L</Text>
            <Text style={styles.collectedOf}>of ₹5.00L</Text>
          </View>
          {/* Progress bar 66% */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '66%' }]} />
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Pending</Text>
              <Text style={styles.statValue}>4</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Overdue</Text>
              <Text style={[styles.statValue, { color: '#E05555' }]}>2</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Commission</Text>
              <Text style={[styles.statValue, { color: '#4CAF50' }]}>₹16.2k</Text>
            </View>
          </View>
        </View>

        {/* Start today's collection */}
        <TouchableOpacity style={styles.collectBtn} onPress={() => navigation.navigate('Collect')} activeOpacity={0.8}>
          <Text style={styles.collectBtnText}>Start today's collection</Text>
        </TouchableOpacity>

        {/* My groups */}
        <Text style={styles.sectionLabel}>MY GROUPS</Text>
        {GROUPS.map((g) => (
          <TouchableOpacity key={g.name} style={styles.groupCard} onPress={() => navigation.navigate('Collect')} activeOpacity={0.8}>
            <View style={[styles.ring, { borderColor: g.ringColor }]}>
              <Text style={[styles.ringPct, { color: g.ringColor }]}>{g.pct}%</Text>
            </View>
            <View style={styles.groupInfo}>
              <Text style={styles.groupName}>{g.name}</Text>
              <Text style={styles.groupSub}>{g.sub}</Text>
            </View>
            <Text style={[styles.groupStatus, { color: g.statusColor }]}>{g.statusLabel}</Text>
          </TouchableOpacity>
        ))}

        {/* Collection rate card */}
        <View style={styles.rateCard}>
          <View style={styles.rateHeader}>
            <Text style={styles.rateLabel}>Collection rate, last 6 months</Text>
            <Text style={styles.ratePct}>94%</Text>
          </View>
          <View style={styles.chart}>
            {SPARKLINE.map((v, i) => (
              <View
                key={i}
                style={[
                  styles.bar,
                  { height: (v / 100) * MAX_H, opacity: 0.35 + i * 0.065 },
                ]}
              />
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  collectedCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  collectedLabel: { color: colors.textSub, fontSize: 13 },
  collectedRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  collectedAmount: { color: colors.text, fontSize: 38, fontWeight: '700' },
  collectedOf: { color: colors.textSub, fontSize: 15, marginBottom: 6 },
  progressTrack: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  statsRow: { flexDirection: 'row', gap: 8 },
  statItem: { flex: 1 },
  statLabel: { color: colors.textSub, fontSize: 12, marginBottom: 4 },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '700' },
  collectBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  collectBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  sectionLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 4 },
  groupCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  ring: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringPct: { fontSize: 13, fontWeight: '700' },
  groupInfo: { flex: 1, gap: 3 },
  groupName: { color: colors.text, fontSize: 15, fontWeight: '600' },
  groupSub: { color: colors.textSub, fontSize: 12 },
  groupStatus: { fontSize: 13, fontWeight: '500' },
  rateCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  },
  rateHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rateLabel: { color: colors.text, fontSize: 14 },
  ratePct: { color: '#4CAF50', fontSize: 16, fontWeight: '700' },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: MAX_H,
    gap: 3,
  },
  bar: {
    flex: 1,
    backgroundColor: colors.accent,
    borderRadius: 2,
  },
});
