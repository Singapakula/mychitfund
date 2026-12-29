import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import BidSlider from '../../components/BidSlider';
import colors from '../../theme/colors';

const CHIT_TOTAL = 100000;
const MIN_BID = 5000;
const MAX_BID = 30000;

function calcPayout(bid: number) {
  return Math.round((CHIT_TOTAL - bid) * 0.95);
}

const PAST = [
  { month: 'M7', member: 'Member #12', amount: '₹8,200' },
  { month: 'M6', member: 'Member #3', amount: '₹9,400' },
  { month: 'M5', member: 'Member #19', amount: '₹11,000' },
];

export default function AuctionsTab() {
  const [bidValue, setBidValue] = useState(17000);
  const [showBidSheet, setShowBidSheet] = useState(false);
  const [bidPlaced, setBidPlaced] = useState(false);

  // Bidder list changes once a bid is placed
  const bidders = bidPlaced
    ? [
        { member: 'You', amount: `₹${bidValue.toLocaleString('en-IN')}`, isMe: true },
        { member: 'Member #15', amount: '₹9,000', isMe: false },
        { member: 'Member #4', amount: '₹9,800', isMe: false },
      ]
    : [
        { member: 'Member #7', amount: '₹8,400', isMe: false },
        { member: 'Member #15', amount: '₹9,000', isMe: false },
        { member: 'Member #4', amount: '₹9,800', isMe: false },
      ];

  const handleConfirm = () => {
    setBidPlaced(true);
    setShowBidSheet(false);
  };

  const payout = calcPayout(bidValue);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Title */}
        <View style={styles.titleRow}>
          <Text style={styles.title}>Auctions</Text>
          <Text style={styles.liveTag}>Bidding open</Text>
        </View>

        {/* Active auction card */}
        <View style={styles.auctionCard}>
          <View style={styles.auctionHeader}>
            <Text style={styles.auctionTitle}>KPHB 1L Chit · Month 8</Text>
            <View style={styles.timer}>
              <View style={styles.timerDot} />
              <Text style={styles.timerText}>0:00</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Lowest bid now</Text>
              <Text style={styles.statValue}>₹8,400</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Bidders</Text>
              <Text style={styles.statValue}>11</Text>
            </View>
          </View>

          {/* Bidder list */}
          {bidders.map((bid, i) => (
            <View key={i} style={styles.bidRow}>
              <View style={[styles.bidDot, bid.isMe && { backgroundColor: colors.accent }]} />
              <Text style={[styles.bidMember, bid.isMe && { color: colors.text }]}>
                {bid.member}
              </Text>
              <Text style={styles.bidAmount}>{bid.amount}</Text>
            </View>
          ))}

          {/* Confirmation message after bid placed */}
          {bidPlaced && (
            <View style={styles.confirmCard}>
              <Text style={styles.confirmText}>
                Your bid of ₹{bidValue.toLocaleString('en-IN')} is in. You'll be notified when the agent closes bidding.
              </Text>
            </View>
          )}

          {/* Action button */}
          <TouchableOpacity
            style={styles.placeBtn}
            onPress={() => setShowBidSheet(true)}
            activeOpacity={0.8}>
            <Text style={styles.placeBtnText}>
              {bidPlaced ? 'Revise my bid' : 'Place my bid'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Past auctions */}
        <Text style={styles.pastLabel}>PAST AUCTIONS</Text>
        <View style={styles.pastList}>
          {PAST.map((item, i) => (
            <View key={i} style={styles.pastRow}>
              <Text style={styles.pastMonth}>{item.month}</Text>
              <Text style={styles.pastMember}>{item.member}</Text>
              <Text style={styles.pastAmount}>{item.amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Place my bid — bottom sheet ─────────────────────────────────────── */}
      <Modal
        visible={showBidSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowBidSheet(false)}>
        <View style={sheet.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowBidSheet(false)} />
          <View style={sheet.container}>
            <View style={sheet.handle} />

            <Text style={sheet.title}>Place my bid</Text>
            <Text style={sheet.desc}>
              Lowest bid so far is ₹8,400. Bidding lower wins the lift but reduces your payout.
            </Text>

            <Text style={sheet.bidAmount}>
              ₹{bidValue.toLocaleString('en-IN')}
            </Text>

            <BidSlider min={MIN_BID} max={MAX_BID} value={bidValue} onChange={setBidValue} />

            <View style={sheet.rangeRow}>
              <Text style={sheet.rangeText}>₹5,000</Text>
              <Text style={sheet.rangeText}>₹30,000</Text>
            </View>

            <View style={sheet.payoutBox}>
              <Text style={sheet.payoutText}>
                You'd take home ₹{payout.toLocaleString('en-IN')} after the agent's 5% commission.
              </Text>
            </View>

            <TouchableOpacity style={sheet.confirmBtn} onPress={handleConfirm} activeOpacity={0.8}>
              <Text style={sheet.confirmBtnText}>
                Confirm bid of ₹ {bidValue.toLocaleString('en-IN')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ── Auction screen styles ────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  liveTag: { color: '#D4A017', fontSize: 14, fontWeight: '500' },
  auctionCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  },
  auctionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  auctionTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  timer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  timerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E05555' },
  timerText: { color: '#E05555', fontSize: 14, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, backgroundColor: colors.bg, borderRadius: 8, padding: 12 },
  statLabel: { color: colors.textSub, fontSize: 12, marginBottom: 6 },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '700' },
  bidRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bidDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.textSub },
  bidMember: { flex: 1, color: colors.textSub, fontSize: 14 },
  bidAmount: { color: colors.text, fontSize: 14, fontWeight: '500' },
  confirmCard: {
    backgroundColor: colors.cardSelected,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: 12,
  },
  confirmText: { color: colors.text, fontSize: 13, lineHeight: 18 },
  placeBtn: {
    borderWidth: 1,
    borderColor: colors.borderAccent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  placeBtnText: { color: colors.accent, fontSize: 15, fontWeight: '600' },
  pastLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  pastList: { gap: 8 },
  pastRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 14,
  },
  pastMonth: { color: colors.textSub, fontSize: 13, width: 28 },
  pastMember: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '500' },
  pastAmount: { color: colors.text, fontSize: 14, fontWeight: '600' },
});

// ── Bid sheet styles ─────────────────────────────────────────────────────────
const sheet = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
    gap: 16,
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
  bidAmount: {
    color: colors.text,
    fontSize: 40,
    fontWeight: '700',
    textAlign: 'center',
  },
  rangeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 },
  rangeText: { color: colors.textSub, fontSize: 12 },
  payoutBox: {
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  payoutText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  confirmBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
});
