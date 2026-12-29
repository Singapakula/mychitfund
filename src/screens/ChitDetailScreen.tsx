import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { HomeStackParamList } from '../navigation/HomeStack';
import Header from '../components/Header';
import colors from '../theme/colors';

const GREEN = '#4CAF50';
const ORANGE = '#D4A017';
const RED = '#E05555';

// ─── Static data ──────────────────────────────────────────────────────────────

type HistoryItem = {
  id: string;
  month: string;
  day: string;
  amount: string;
  method: string;
  status: string;
  isPaid: boolean;
};

const HISTORY: HistoryItem[] = [
  { id: '1', month: 'Aug', day: '26', amount: '₹5,000', method: 'Cash · Srinivas Rao', status: 'Paid', isPaid: true },
  { id: '2', month: 'Jul', day: '26', amount: '₹5,000', method: 'UPI · auto-confirmed', status: 'Paid', isPaid: true },
  { id: '3', month: 'Jun', day: '26', amount: '₹5,000', method: 'UPI · auto-confirmed', status: 'Paid', isPaid: true },
  { id: '4', month: 'May', day: '26', amount: '₹5,000', method: 'Cash · Srinivas Rao', status: 'Paid', isPaid: true },
  { id: '5', month: 'Sep', day: '26', amount: '₹5,000', method: 'Due on the 5th', status: 'Upcoming', isPaid: false },
];

const LEDGER = [
  {
    id: '1',
    title: 'Month 8 — collection opened',
    date: 'Sep 1, 9:00 am',
    body: '₹1,00,000 target across 20 members. ₹5,000 due from each by the 5th.',
  },
  {
    id: '2',
    title: 'Month 7 — payout released',
    date: 'Aug 8, 11:40 am',
    body: 'Member #12 won at ₹8,200. Payout ₹91,800 after 5% commission. Dividend ₹410 credited to each of the other 19 members.',
  },
  {
    id: '3',
    title: 'Month 7 — auction closed',
    date: 'Aug 5, 6:30 pm',
    body: '7 bidders. Lowest bid ₹8,200 by Member #12.',
  },
  {
    id: '4',
    title: 'Month 7 — collection complete',
    date: 'Aug 4, 7:02 pm',
    body: '20 of 20 members paid. ₹1,00,000 collected, 3 by cash and 17 by UPI.',
  },
];

const MEMBERS = [
  { num: '#01', name: 'You (Ravi K.)', status: 'Paid 7/8', color: GREEN },
  { num: '#04', name: 'Member #4', status: 'Lifted M3', color: colors.textSub },
  { num: '#07', name: 'Member #7', status: 'Paid 8/8', color: GREEN },
  { num: '#12', name: 'Member #12', status: 'Lifted M7', color: colors.textSub },
  { num: '#15', name: 'Member #15', status: 'Pending', color: ORANGE },
  { num: '#18', name: 'Member #18', status: 'Overdue', color: RED },
];

// ─── Overview tab ────────────────────────────────────────────────────────────

function OverviewContent() {
  return (
    <ScrollView contentContainerStyle={s.tabContent}>
      {/* Progress card */}
      <View style={s.card}>
        <View style={s.progressHeader}>
          <View>
            <Text style={s.label}>Paid so far</Text>
            <Text style={s.bigAmount}>₹35,000</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.label}>Remaining</Text>
            <Text style={s.remaining}>₹65,000</Text>
          </View>
        </View>
        <View style={s.barTrack}>
          <View style={s.barFill} />
        </View>
        <View style={s.barMeta}>
          <Text style={s.metaText}>12 months left</Text>
          <Text style={s.metaText}>₹5,000 every 5th</Text>
        </View>
      </View>

      {/* Stat boxes */}
      <View style={s.statsRow}>
        <View style={[s.card, { flex: 1 }]}>
          <Text style={s.label}>My lift status</Text>
          <Text style={s.statValue}>Not lifted yet</Text>
        </View>
        <View style={[s.card, { flex: 1 }]}>
          <Text style={s.label}>Dividend earned</Text>
          <Text style={[s.statValue, { color: GREEN }]}>+₹4,200</Text>
        </View>
      </View>

      {/* Info card */}
      <View style={s.infoCard}>
        <Text style={s.infoIcon}>ⓘ</Text>
        <Text style={s.infoText}>
          Every figure here is written by your agent into an append-only ledger.
          Nothing can be edited after it is posted — open the Ledger tab to see the trail.
        </Text>
      </View>

      {/* Auction CTA */}
      <TouchableOpacity style={s.auctionBtn} activeOpacity={0.8}>
        <Text style={s.auctionLabel}>
          Auction opens in{' '}
          <Text style={s.auctionTime}>0:00</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── History tab ─────────────────────────────────────────────────────────────

function HistoryContent() {
  const [receipt, setReceipt] = useState<HistoryItem | null>(null);

  return (
    <>
      <ScrollView contentContainerStyle={s.tabContent}>
        {HISTORY.map(item => (
          <TouchableOpacity
            key={item.id}
            style={s.card}
            onPress={() => item.isPaid && setReceipt(item)}
            activeOpacity={item.isPaid ? 0.7 : 1}>
            <View style={h.row}>
              <View style={h.dateBox}>
                <Text style={h.month}>{item.month}</Text>
                <Text style={h.day}>{item.day}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={h.amount}>{item.amount}</Text>
                <Text style={h.method}>{item.method}</Text>
              </View>
              {item.isPaid ? (
                <Text style={h.paid}>Paid</Text>
              ) : (
                <View style={h.upcomingPill}>
                  <Text style={h.upcomingText}>Upcoming</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Receipt bottom sheet */}
      <Modal
        visible={!!receipt}
        transparent
        animationType="slide"
        onRequestClose={() => setReceipt(null)}>
        <View style={h.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setReceipt(null)} />
          <View style={h.sheet}>
            <View style={h.handle} />
            <View style={h.sheetTitleRow}>
              <View style={h.badge}>
                <Text style={h.badgeText}>Receipt</Text>
              </View>
              <Text style={h.sheetTitle}>Aug 2026 · KPHB 1L Chit</Text>
            </View>
            <View style={h.receiptCard}>
              {[
                { label: 'Amount', value: '₹5,000' },
                { label: 'Paid on', value: 'Aug 4, 2026 · 6:12 pm' },
                { label: 'Marked by', value: 'Srinivas Rao' },
                { label: 'Method', value: 'Cash, marked by agent' },
                { label: 'Running total', value: '₹35,000' },
              ].map(r => (
                <View key={r.label} style={h.receiptRow}>
                  <Text style={h.receiptLabel}>{r.label}</Text>
                  <Text style={h.receiptValue}>{r.value}</Text>
                </View>
              ))}
            </View>
            <View style={h.sheetBtns}>
              <TouchableOpacity style={[h.sheetBtn, h.sheetBtnAccent]} activeOpacity={0.8}>
                <Text style={[h.sheetBtnText, { color: colors.accent }]}>Share as image</Text>
              </TouchableOpacity>
              <TouchableOpacity style={h.sheetBtn} activeOpacity={0.8}>
                <Text style={h.sheetBtnText}>Report a mismatch</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

// ─── Ledger tab ──────────────────────────────────────────────────────────────

function LedgerContent() {
  return (
    <ScrollView contentContainerStyle={s.tabContent}>
      {/* Banner */}
      <View style={l.banner}>
        <Text style={l.bannerIcon}>🔒</Text>
        <Text style={l.bannerText}>
          Append-only · agent-authored · visible to all 20 members
        </Text>
      </View>

      {/* Timeline */}
      {LEDGER.map((entry, i) => (
        <View key={entry.id} style={l.entry}>
          <View style={l.dotCol}>
            <View style={l.dot} />
            {i < LEDGER.length - 1 && <View style={l.line} />}
          </View>
          <View style={l.body}>
            <View style={l.titleRow}>
              <Text style={l.entryTitle}>{entry.title}</Text>
              <Text style={l.entryDate}> {entry.date}</Text>
            </View>
            <Text style={l.entryBody}>{entry.body}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

// ─── Members tab ─────────────────────────────────────────────────────────────

function MembersContent() {
  return (
    <ScrollView contentContainerStyle={s.tabContent}>
      <Text style={m.info}>
        Identities are masked — this group has anonymous bidding on.
      </Text>
      <View style={m.list}>
        {MEMBERS.map(member => (
          <View key={member.num} style={s.card}>
            <View style={m.row}>
              <Text style={m.num}>{member.num}</Text>
              <Text style={m.name}>{member.name}</Text>
              <Text style={[m.status, { color: member.color }]}>{member.status}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// ─── Main screen ─────────────────────────────────────────────────────────────

const TABS = ['Overview', 'History', 'Ledger', 'Members'];

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, 'ChitDetail'>;
  route: RouteProp<HomeStackParamList, 'ChitDetail'>;
};

export default function ChitDetailScreen({ navigation, route }: Props) {
  const { name, subtitle } = route.params;
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <Header />

      {/* Back + chit title */}
      <View style={s.subHeader}>
        <TouchableOpacity
          style={s.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <Text style={s.backArrow}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={s.chitName}>{name}</Text>
          <Text style={s.chitSub}>{subtitle}</Text>
        </View>
      </View>

      {/* Top tab bar */}
      <View style={s.tabBar}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={s.tabItem}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.7}>
            <Text style={[s.tabLabel, activeTab === tab && s.tabLabelActive]}>
              {tab}
            </Text>
            {activeTab === tab && <View style={s.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab content */}
      <View style={{ flex: 1 }}>
        {activeTab === 'Overview' && <OverviewContent />}
        {activeTab === 'History' && <HistoryContent />}
        {activeTab === 'Ledger' && <LedgerContent />}
        {activeTab === 'Members' && <MembersContent />}
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

// Shared styles used across tab content components
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  tabContent: { padding: 16, gap: 12 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  // Sub-header
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { color: colors.text, fontSize: 18 },
  chitName: { color: colors.text, fontSize: 18, fontWeight: '700' },
  chitSub: { color: colors.textSub, fontSize: 13, marginTop: 1 },
  // Top tabs
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabLabel: { color: colors.textSub, fontSize: 14 },
  tabLabelActive: { color: colors.text, fontWeight: '600' },
  tabUnderline: {
    height: 2,
    width: '80%',
    backgroundColor: colors.accent,
    borderRadius: 1,
    marginTop: 8,
  },
  // Overview
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: colors.textSub, fontSize: 12, marginBottom: 4 },
  bigAmount: { color: colors.text, fontSize: 28, fontWeight: '700' },
  remaining: { color: colors.text, fontSize: 18, fontWeight: '600' },
  barTrack: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    width: '35%',
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  barMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  metaText: { color: colors.textSub, fontSize: 12 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statValue: { color: colors.text, fontSize: 16, fontWeight: '600' },
  infoCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    alignItems: 'flex-start',
  },
  infoIcon: { fontSize: 16, color: colors.textSub, marginTop: 1 },
  infoText: { flex: 1, color: colors.textSub, fontSize: 13, lineHeight: 18 },
  auctionBtn: {
    borderWidth: 1,
    borderColor: colors.borderAccent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  auctionLabel: { color: colors.accent, fontSize: 15 },
  auctionTime: { fontWeight: '700' },
});

// History styles
const h = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dateBox: { width: 38, alignItems: 'center' },
  month: { color: colors.textSub, fontSize: 12 },
  day: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 2 },
  amount: { color: colors.text, fontSize: 16, fontWeight: '600' },
  method: { color: colors.textSub, fontSize: 12, marginTop: 2 },
  paid: { color: GREEN, fontSize: 13, fontWeight: '600' },
  upcomingPill: {
    backgroundColor: colors.cardSelected,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  upcomingText: { color: colors.textSub, fontSize: 12 },
  // Bottom sheet
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet: {
    backgroundColor: '#1C1C2E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderAccent,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  badge: {
    backgroundColor: colors.cardSelected,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  sheetTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  receiptCard: {
    backgroundColor: colors.bg,
    borderRadius: 10,
    padding: 14,
    gap: 12,
    marginBottom: 16,
  },
  receiptRow: { flexDirection: 'row', justifyContent: 'space-between' },
  receiptLabel: { color: colors.textSub, fontSize: 13 },
  receiptValue: { color: colors.text, fontSize: 13, fontWeight: '500' },
  sheetBtns: { flexDirection: 'row', gap: 10 },
  sheetBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  sheetBtnAccent: { borderColor: colors.accent },
  sheetBtnText: { color: colors.text, fontSize: 14, fontWeight: '500' },
});

// Ledger styles
const l = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.cardSelected,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: 12,
  },
  bannerIcon: { fontSize: 14 },
  bannerText: { flex: 1, color: colors.textSub, fontSize: 13 },
  entry: { flexDirection: 'row', gap: 14 },
  dotCol: { alignItems: 'center', width: 14 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
    marginTop: 3,
  },
  line: { flex: 1, width: 1.5, backgroundColor: colors.border, marginVertical: 4 },
  body: { flex: 1, paddingBottom: 20, gap: 6 },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  entryTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
  entryDate: { color: colors.textSub, fontSize: 12 },
  entryBody: { color: colors.textSub, fontSize: 13, lineHeight: 18 },
});

// Members styles
const m = StyleSheet.create({
  info: { color: colors.textSub, fontSize: 13 },
  list: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  num: { color: colors.textSub, fontSize: 13, width: 32 },
  name: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '500' },
  status: { fontSize: 13, fontWeight: '500' },
});
