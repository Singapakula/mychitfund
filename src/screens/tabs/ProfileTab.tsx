import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import colors from '../../theme/colors';

const SETTINGS = [
  { label: 'Language', value: 'English' },
  { label: 'App lock', value: 'PIN + Face' },
  { label: 'Reminders', value: '1 day before' },
  { label: 'Add agent role', value: 'Set up' },
  { label: 'Help & support', value: '' },
];

export default function ProfileTab() {
  const [showPlans, setShowPlans] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profile</Text>

        {/* P&L card */}
        <View style={styles.plCard}>
          <Text style={styles.sectionLabel}>PROFIT & LOSS, ALL CHITS</Text>
          <View style={styles.plRow}>
            <View style={styles.plStat}>
              <Text style={styles.plStatLabel}>Paid in</Text>
              <Text style={styles.plStatValue}>₹75,000</Text>
            </View>
            <View style={styles.plStat}>
              <Text style={styles.plStatLabel}>Received</Text>
              <Text style={styles.plStatValue}>₹79,200</Text>
            </View>
            <View style={styles.plStat}>
              <Text style={styles.plStatLabel}>Net</Text>
              <Text style={[styles.plStatValue, styles.netGreen]}>+₹4,200</Text>
            </View>
          </View>
          <Text style={styles.plNote}>
            You're ₹4,200 ahead by waiting instead of lifting in month 3.
          </Text>
        </View>

        {/* Pro upgrade card */}
        <View style={styles.proCard}>
          <View style={styles.proHeader}>
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>Pro</Text>
            </View>
            <Text style={styles.proTitle}>Unlimited chits · ₹299/yr</Text>
          </View>
          <Text style={styles.proDesc}>
            You're on the free plan — 2 chits. Upgrade to join more and get WhatsApp receipts.
          </Text>
          <TouchableOpacity style={styles.plansBtn} onPress={() => setShowPlans(true)} activeOpacity={0.8}>
            <Text style={styles.plansBtnText}>See plans</Text>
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
              {item.value ? (
                <Text style={styles.settingValue}>{item.value}</Text>
              ) : null}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* See plans — bottom sheet ─────────────────────────────────────────── */}
      <Modal
        visible={showPlans}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPlans(false)}>
        <View style={sheet.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowPlans(false)} />
          <View style={sheet.container}>
            <View style={sheet.handle} />

            <Text style={sheet.title}>You're at 2 of 2 free chits</Text>
            <Text style={sheet.desc}>
              Unlock unlimited chits, WhatsApp receipts and the profit/loss export.
            </Text>

            {/* Plan cards */}
            <View style={sheet.planRow}>
              {/* Free plan */}
              <View style={sheet.planCard}>
                <Text style={sheet.planTier}>Free</Text>
                <Text style={sheet.planPrice}>₹0</Text>
                <Text style={sheet.planFeature}>2 chits</Text>
                <Text style={sheet.planFeature}>Manual receipts</Text>
              </View>

              {/* Pro plan */}
              <View style={[sheet.planCard, sheet.planCardPro]}>
                <Text style={[sheet.planTier, sheet.planTierPro]}>Pro</Text>
                <View style={sheet.planPriceRow}>
                  <Text style={[sheet.planPrice, sheet.planPricePro]}>₹299</Text>
                  <Text style={sheet.planPriceUnit}>/yr</Text>
                </View>
                <Text style={[sheet.planFeature, sheet.planFeaturePro]}>Unlimited chits</Text>
                <Text style={[sheet.planFeature, sheet.planFeaturePro]}>WhatsApp receipts</Text>
                <Text style={[sheet.planFeature, sheet.planFeaturePro]}>P&L export</Text>
              </View>
            </View>

            <TouchableOpacity style={sheet.upgradeBtn} activeOpacity={0.8}>
              <Text style={sheet.upgradeBtnText}>Upgrade with UPI</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowPlans(false)} activeOpacity={0.7}>
              <Text style={sheet.notNow}>Not now</Text>
            </TouchableOpacity>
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
  sectionLabel: {
    color: colors.textSub,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  plCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  plRow: { flexDirection: 'row', gap: 8 },
  plStat: { flex: 1 },
  plStatLabel: { color: colors.textSub, fontSize: 12, marginBottom: 4 },
  plStatValue: { color: colors.text, fontSize: 18, fontWeight: '700' },
  netGreen: { color: '#4CAF50' },
  plNote: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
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
  plansBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  plansBtnText: { color: colors.accent, fontSize: 15, fontWeight: '600' },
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
  settingBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLabel: { color: colors.text, fontSize: 15 },
  settingValue: { color: colors.textSub, fontSize: 14 },
});

const sheet = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 18,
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
  desc: { color: colors.textSub, fontSize: 14, lineHeight: 20 },
  planRow: { flexDirection: 'row', gap: 12 },
  planCard: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },
  planCardPro: {
    borderColor: colors.accent,
    backgroundColor: '#1A1540',
  },
  planTier: { color: colors.textSub, fontSize: 13, fontWeight: '600' },
  planTierPro: { color: colors.text },
  planPriceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  planPrice: { color: colors.text, fontSize: 28, fontWeight: '700' },
  planPricePro: { color: colors.text },
  planPriceUnit: { color: colors.textSub, fontSize: 14, marginBottom: 4 },
  planFeature: { color: colors.textSub, fontSize: 13, lineHeight: 20 },
  planFeaturePro: { color: colors.text },
  upgradeBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  upgradeBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  notNow: {
    color: colors.accent,
    fontSize: 15,
    textAlign: 'center',
  },
});
