import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import BidSlider from '../../components/BidSlider';
import colors from '../../theme/colors';

const STATUS_DUE = '#D4A017';
const STATUS_OVERDUE = '#E05555';
const CHIT_TOTAL = 100000;
const MIN_BID = 5000;
const MAX_BID = 30000;

// ── Bid calculator formulas ──────────────────────────────────────────────────
function calcPayout(bid: number) {
  return Math.round((CHIT_TOTAL - bid) * 0.95);
}
function calcEffectiveCost(bid: number) {
  return (bid / CHIT_TOTAL * 100).toFixed(1);
}
// Linear fit matching: ₹12,500→₹1,620  |  ₹17,000→₹4,320
function calcWarningCost(bid: number) {
  return Math.max(0, Math.round(bid * 0.6 - 5880));
}

// ── Payment row ──────────────────────────────────────────────────────────────
interface PaymentRowProps {
  name: string;
  date: string;
  amount: string;
  status: string;
  statusColor: string;
}

function PaymentRow({ name, date, amount, status, statusColor }: PaymentRowProps) {
  return (
    <View style={row.container}>
      <View>
        <Text style={row.name}>{name}</Text>
        <Text style={row.date}>{date}</Text>
      </View>
      <View style={row.right}>
        <Text style={row.amount}>{amount}</Text>
        <Text style={[row.status, { color: statusColor }]}>{status}</Text>
      </View>
    </View>
  );
}

const row = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  name: { color: colors.text, fontSize: 14, fontWeight: '500' },
  date: { color: colors.textSub, fontSize: 12, marginTop: 2 },
  right: { alignItems: 'flex-end', gap: 3 },
  amount: { color: colors.text, fontSize: 14, fontWeight: '600' },
  status: { fontSize: 12 },
});

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm'];

// ── Screen ───────────────────────────────────────────────────────────────────
export default function PaymentsTab() {
  const [bidValue, setBidValue] = useState(17000);
  const [showUpi, setShowUpi] = useState(false);

  const payout = calcPayout(bidValue);
  const effectiveCost = calcEffectiveCost(bidValue);
  const warningCost = calcWarningCost(bidValue);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Payments</Text>

        {/* Due now card */}
        <View style={styles.dueCard}>
          <Text style={styles.dueLabel}>DUE NOW</Text>
          <View style={styles.dueRow}>
            <View>
              <Text style={styles.dueAmount}>₹25,000</Text>
              <Text style={styles.dueGroups}>across 2 groups</Text>
            </View>
            <TouchableOpacity style={styles.upiBtn} onPress={() => setShowUpi(true)} activeOpacity={0.8}>
              <Text style={styles.upiText}>Pay by UPI</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment rows */}
        <View style={styles.rows}>
          <PaymentRow name="KPHB 1L Chit" date="Due Sep 5" amount="₹5,000" status="Due in 3 days" statusColor={STATUS_DUE} />
          <PaymentRow name="Miyapur 5L Chit" date="Was due Sep 1" amount="₹20,000" status="Overdue" statusColor={STATUS_OVERDUE} />
          <PaymentRow name="KPHB 1L Chit" date="Oct 5" amount="₹5,000" status="Upcoming" statusColor={colors.textSub} />
        </View>

        {/* Bid calculator */}
        <View style={styles.calcCard}>
          <View style={styles.calcHeader}>
            <Text style={styles.calcTitle}>Bid calculator</Text>
            <TouchableOpacity style={styles.whatIfBtn} activeOpacity={0.8}>
              <Text style={styles.whatIfText}>What-if</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.calcSub}>
            If I lift at{' '}
            <Text style={styles.calcHighlight}>
              ₹{bidValue.toLocaleString('en-IN')}
            </Text>
          </Text>

          <BidSlider min={MIN_BID} max={MAX_BID} value={bidValue} onChange={setBidValue} />

          <View style={styles.calcGrid}>
            <View style={styles.calcCell}>
              <Text style={styles.calcCellLabel}>You'd receive</Text>
              <Text style={styles.calcCellValue}>₹{payout.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.calcCell}>
              <Text style={styles.calcCellLabel}>Effective cost</Text>
              <Text style={styles.calcCellValue}>{effectiveCost}% of chit</Text>
            </View>
          </View>

          {warningCost > 0 && (
            <Text style={styles.calcWarning}>
              Bidding this high costs you ₹{warningCost.toLocaleString('en-IN')} against waiting two more months.
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Pay by UPI — bottom sheet ──────────────────────────────────────── */}
      <Modal
        visible={showUpi}
        transparent
        animationType="slide"
        onRequestClose={() => setShowUpi(false)}>
        <View style={upi.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowUpi(false)} />
          <View style={upi.container}>
            <View style={upi.handle} />

            <Text style={upi.title}>Pay ₹5,000 — KPHB 1L Chit</Text>

            <View style={upi.appList}>
              {UPI_APPS.map((app, i) => (
                <TouchableOpacity
                  key={app}
                  style={[upi.appRow, i < UPI_APPS.length - 1 && upi.appBorder]}
                  activeOpacity={0.7}>
                  <View style={upi.appIcon} />
                  <Text style={upi.appName}>{app}</Text>
                  <Text style={upi.appChevron}>›</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={upi.note}>
              When the payment lands, the agent's Collect screen marks you paid automatically — no one has to remember.
            </Text>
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
  dueCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  dueLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  dueRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  dueAmount: { color: colors.text, fontSize: 34, fontWeight: '700' },
  dueGroups: { color: colors.textSub, fontSize: 13, marginTop: 2 },
  upiBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  upiText: { color: colors.accent, fontSize: 14, fontWeight: '600' },
  rows: { gap: 8 },
  calcCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  },
  calcHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  calcTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  whatIfBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  whatIfText: { color: colors.accent, fontSize: 13 },
  calcSub: { color: colors.textSub, fontSize: 14 },
  calcHighlight: { color: colors.text, fontSize: 22, fontWeight: '700' },
  calcGrid: { flexDirection: 'row', gap: 8 },
  calcCell: { flex: 1, backgroundColor: colors.bg, borderRadius: 8, padding: 12 },
  calcCellLabel: { color: colors.textSub, fontSize: 12, marginBottom: 4 },
  calcCellValue: { color: colors.text, fontSize: 16, fontWeight: '600' },
  calcWarning: { color: STATUS_DUE, fontSize: 13, lineHeight: 18 },
});

const upi = StyleSheet.create({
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
  title: { color: colors.text, fontSize: 20, fontWeight: '700' },
  appList: {
    backgroundColor: colors.bg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  appRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    gap: 14,
  },
  appBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  appIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  appName: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '500' },
  appChevron: { color: colors.textSub, fontSize: 22 },
  note: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
});
