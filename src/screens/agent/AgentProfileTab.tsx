import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

const SETTINGS = [
  { label: 'Default commission', value: '5%' },
  { label: 'Message language', value: 'Telugu' },
  { label: 'Pro plan', value: '₹999/yr' },
  { label: 'Add customer role', value: 'Set up' },
];

export default function AgentProfileTab() {
  const [showReport, setShowReport] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Trust profile</Text>

        {/* Verified agent card */}
        <View style={styles.verifiedCard}>
          <View style={styles.verifiedHeader}>
            <View style={styles.verifiedIcon}>
              <Text style={styles.verifiedCheck}>✓</Text>
            </View>
            <View>
              <Text style={styles.verifiedTitle}>Verified Agent</Text>
              <Text style={styles.verifiedSub}>Aadhaar + PAN checked · Mar 2026</Text>
            </View>
          </View>
          <View style={styles.verifiedStats}>
            <View style={styles.verifiedStat}>
              <Text style={styles.verifiedStatLabel}>Cycles completed</Text>
              <Text style={styles.verifiedStatValue}>7</Text>
            </View>
            <View style={styles.verifiedStat}>
              <Text style={styles.verifiedStatLabel}>Open disputes</Text>
              <Text style={[styles.verifiedStatValue, { color: '#4CAF50' }]}>0</Text>
            </View>
          </View>
          <Text style={styles.verifiedNote}>
            This badge shows on every group card your members see. It is removed automatically while a dispute is open.
          </Text>
        </View>

        {/* Pro report card */}
        <View style={styles.proCard}>
          <View style={styles.proHeader}>
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>Pro</Text>
            </View>
            <Text style={styles.proTitle}>Month-end PDF report</Text>
          </View>
          <Text style={styles.proDesc}>
            Collected vs pending per group, commission earned, defaulter summary — one tap to WhatsApp.
          </Text>
          <TouchableOpacity style={styles.reportBtn} onPress={() => setShowReport(true)} activeOpacity={0.8}>
            <Text style={styles.reportBtnText}>Generate August report</Text>
          </TouchableOpacity>
        </View>

        {/* Settings list */}
        <View style={styles.settingsList}>
          {SETTINGS.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.settingRow,
                i < SETTINGS.length - 1 && styles.settingBorder,
              ]}
              activeOpacity={0.6}>
              <Text style={styles.settingLabel}>{item.label}</Text>
              <Text style={styles.settingValue}>{item.value}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* August report bottom sheet ─────────────────────────────────────── */}
      <Modal
        visible={showReport}
        transparent
        animationType="slide"
        onRequestClose={() => setShowReport(false)}>
        <View style={rep.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowReport(false)} />
          <View style={rep.container}>
            <View style={rep.handle} />

            <Text style={rep.title}>August collection report</Text>

            <View style={rep.statsCard}>
              <View style={rep.statRow}>
                <Text style={rep.statLabel}>Collected</Text>
                <Text style={rep.statValue}>₹3,20,000</Text>
              </View>
              <View style={rep.statRow}>
                <Text style={rep.statLabel}>Pending</Text>
                <Text style={[rep.statValue, { color: '#D4A017' }]}>₹80,000</Text>
              </View>
              <View style={rep.statRow}>
                <Text style={rep.statLabel}>Overdue</Text>
                <Text style={[rep.statValue, { color: '#E05555' }]}>₹1,00,000 · 4 members</Text>
              </View>
              <View style={[rep.statRow, { borderBottomWidth: 0 }]}>
                <Text style={rep.statLabel}>Commission earned</Text>
                <Text style={[rep.statValue, { color: '#4CAF50' }]}>₹16,200</Text>
              </View>
            </View>

            <View style={rep.btnRow}>
              <TouchableOpacity style={rep.shareBtn} activeOpacity={0.8}>
                <Text style={rep.shareBtnText}>Share PDF to WhatsApp</Text>
              </TouchableOpacity>
              <TouchableOpacity style={rep.emailBtn} activeOpacity={0.8}>
                <Text style={rep.emailBtnText}>Email</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  verifiedCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: 16,
    gap: 14,
  },
  verifiedHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  verifiedIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cardSelected,
    borderWidth: 1,
    borderColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedCheck: { color: colors.accent, fontSize: 18, fontWeight: '700' },
  verifiedTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  verifiedSub: { color: colors.textSub, fontSize: 12, marginTop: 2 },
  verifiedStats: { flexDirection: 'row', gap: 10 },
  verifiedStat: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: 8,
    padding: 12,
    gap: 6,
  },
  verifiedStatLabel: { color: colors.textSub, fontSize: 12 },
  verifiedStatValue: { color: colors.text, fontSize: 28, fontWeight: '700' },
  verifiedNote: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
  proCard: {
    backgroundColor: '#1A1540',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: 16,
    gap: 12,
  },
  proHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  proBadge: {
    backgroundColor: colors.cardSelected,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  proBadgeText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  proTitle: { color: colors.text, fontSize: 15, fontWeight: '600' },
  proDesc: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
  reportBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  reportBtnText: { color: colors.accent, fontSize: 15, fontWeight: '600' },
  settingsList: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  settingLabel: { color: colors.text, fontSize: 15 },
  settingValue: { color: colors.textSub, fontSize: 14 },
});

const rep = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderAccent,
    alignSelf: 'center',
    marginBottom: 4,
  },
  title: { color: colors.text, fontSize: 22, fontWeight: '700' },
  statsCard: {
    backgroundColor: colors.bg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statLabel: { color: colors.textSub, fontSize: 15 },
  statValue: { color: colors.text, fontSize: 15, fontWeight: '600' },
  btnRow: { flexDirection: 'row', gap: 10 },
  shareBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  shareBtnText: { color: colors.accent, fontSize: 15, fontWeight: '600' },
  emailBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  emailBtnText: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
