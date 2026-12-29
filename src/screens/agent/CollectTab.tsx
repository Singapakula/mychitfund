import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

type Filter = 'all' | 'pending' | 'overdue';

const INITIAL_MEMBERS = [
  { initials: 'RK', name: 'Ravi Kumar',   sub: 'Paid 7 of 8 months',                    amount: '₹5,000', status: 'Pending' as const, statusColor: '#D4A017' },
  { initials: 'SR', name: 'Sunita Reddy', sub: 'Paid 8 of 8 months',                    amount: '₹5,000', status: 'Pending' as const, statusColor: '#D4A017' },
  { initials: 'IS', name: 'Imran Shaikh', sub: 'Overdue 6 days · "promised by Friday"', amount: '₹5,000', status: 'Overdue' as const, statusColor: '#E05555' },
  { initials: 'PN', name: 'Pooja Naik',   sub: 'Overdue 2 days',                        amount: '₹5,000', status: 'Overdue' as const, statusColor: '#E05555' },
  { initials: 'KB', name: 'Kiran Babu',   sub: 'UPI · auto-confirmed',                  amount: '₹5,000', status: 'Paid'    as const, statusColor: '#4CAF50' },
];

type Member = typeof INITIAL_MEMBERS[0];

// ── Member row ────────────────────────────────────────────────────────────────
interface RowProps {
  initials: string;
  name: string;
  sub: string;
  amount: string;
  status: 'Pending' | 'Overdue' | 'Paid';
  statusColor: string;
  isPaid: boolean;
  onMarkPaid: () => void;
  onSendUpi: () => void;
}

function MemberRow({ initials, name, sub, amount, status, statusColor, isPaid, onMarkPaid, onSendUpi }: RowProps) {
  const effectiveStatus = isPaid ? 'Paid' : status;
  const effectiveColor  = isPaid ? '#4CAF50' : statusColor;
  const isOverdue = !isPaid && status === 'Overdue';

  return (
    <View style={[row.container, isOverdue && row.overdueBg, isPaid && row.paidBg]}>
      <View style={row.top}>
        <View style={row.avatar}>
          <Text style={row.avatarText}>{initials}</Text>
        </View>
        <View style={row.info}>
          <Text style={[row.name, isPaid && row.dimText]}>{name}</Text>
          <Text style={row.sub}>{sub}</Text>
        </View>
        <View style={row.right}>
          <Text style={[row.amount, isPaid && row.dimText]}>{amount}</Text>
          <Text style={[row.status, { color: effectiveColor }]}>{effectiveStatus}</Text>
        </View>
        <Text style={row.historyIcon}>↺</Text>
      </View>

      {isPaid ? (
        /* Confirmed state */
        <View style={row.confirmedRow}>
          <Text style={row.confirmedCheck}>⊙</Text>
          <Text style={row.confirmedText}>Marked paid · receipt sent on WhatsApp</Text>
        </View>
      ) : (
        /* Action buttons */
        <View style={row.actions}>
          <TouchableOpacity style={row.markBtn} onPress={onMarkPaid} activeOpacity={0.8}>
            <Text style={row.markBtnText}>Mark paid · cash</Text>
          </TouchableOpacity>
          <TouchableOpacity style={row.upiBtn} onPress={onSendUpi} activeOpacity={0.8}>
            <Text style={row.upiBtnText}>Send UPI link</Text>
          </TouchableOpacity>
          <TouchableOpacity style={row.phoneBtn} activeOpacity={0.8}>
            <Text style={row.phoneBtnText}>✆</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const row = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 12,
  },
  overdueBg: { borderColor: '#4A2020', backgroundColor: '#1C1010' },
  paidBg:    { opacity: 0.6 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.cardSelected,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  name: { color: colors.text, fontSize: 14, fontWeight: '600' },
  dimText: { color: colors.textSub },
  sub: { color: colors.textSub, fontSize: 12 },
  right: { alignItems: 'flex-end', gap: 2 },
  amount: { color: colors.text, fontSize: 14, fontWeight: '600' },
  status: { fontSize: 12 },
  historyIcon: { color: colors.textSub, fontSize: 18 },
  confirmedRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  confirmedCheck: { color: '#4CAF50', fontSize: 16 },
  confirmedText: { color: colors.textSub, fontSize: 13 },
  actions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  markBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  markBtnText: { color: colors.accent, fontSize: 13, fontWeight: '500' },
  upiBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  upiBtnText: { color: colors.text, fontSize: 13 },
  phoneBtn: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneBtnText: { color: colors.accent, fontSize: 18 },
});

// ── Screen ────────────────────────────────────────────────────────────────────
export default function CollectTab() {
  const [filter, setFilter] = useState<Filter>('all');
  const [paidSet, setPaidSet] = useState<Set<string>>(
    new Set(INITIAL_MEMBERS.filter(m => m.status === 'Paid').map(m => m.name))
  );
  const [upiMember, setUpiMember] = useState<Member | null>(null);

  const markPaid = (name: string) => {
    setPaidSet(prev => new Set([...prev, name]));
  };

  const simulateLanding = () => {
    if (upiMember) markPaid(upiMember.name);
    setUpiMember(null);
  };

  const paidCount = paidSet.size;
  const totalAmount = paidCount * 5000;

  const filtered = INITIAL_MEMBERS.filter((m) => {
    if (filter === 'pending') return m.status === 'Pending' && !paidSet.has(m.name);
    if (filter === 'overdue') return m.status === 'Overdue' && !paidSet.has(m.name);
    return true;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sessionLabel}>KPHB 1L Chit · this session</Text>
        <View style={styles.amountRow}>
          <Text style={styles.amount}>₹{(totalAmount).toLocaleString('en-IN')}</Text>
          <Text style={styles.amountMeta}>{paidCount} of 6 on this list</Text>
        </View>

        {/* Filter chips */}
        <View style={styles.chips}>
          {(['all', 'pending', 'overdue'] as Filter[]).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, filter === f && styles.chipActive]}
              onPress={() => setFilter(f)}
              activeOpacity={0.8}>
              <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>
                {f === 'all' ? 'All 20' : f === 'pending' ? 'Pending 3' : 'Overdue 2'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.map((m) => (
          <MemberRow
            key={m.name}
            {...m}
            isPaid={paidSet.has(m.name)}
            onMarkPaid={() => markPaid(m.name)}
            onSendUpi={() => setUpiMember(m)}
          />
        ))}
      </ScrollView>

      {/* UPI link bottom sheet ───────────────────────────────────────────── */}
      <Modal
        visible={upiMember !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setUpiMember(null)}>
        <View style={sheet.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setUpiMember(null)} />
          <View style={sheet.container}>
            <View style={sheet.handle} />

            <Text style={sheet.title}>UPI request · {upiMember?.name}</Text>

            <View style={sheet.body}>
              {/* QR placeholder */}
              <View style={sheet.qrBox}>
                {[0, 1, 2, 3].map((r) => (
                  <View key={r} style={sheet.qrRow}>
                    {[0, 1, 2, 3].map((c) => (
                      <View
                        key={c}
                        style={[
                          sheet.qrCell,
                          (r + c) % 2 === 0 && { backgroundColor: colors.text },
                        ]}
                      />
                    ))}
                  </View>
                ))}
              </View>

              <View style={sheet.bodyInfo}>
                <Text style={sheet.upiAmount}>{upiMember?.amount}</Text>
                <Text style={sheet.upiDesc}>
                  Sent by WhatsApp. When it lands, the row marks itself paid and the member gets a receipt — you don't mark anything.
                </Text>
              </View>
            </View>

            <TouchableOpacity style={sheet.simulateBtn} onPress={simulateLanding} activeOpacity={0.8}>
              <Text style={sheet.simulateBtnText}>Simulate payment landing</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  sessionLabel: { color: colors.textSub, fontSize: 13 },
  amountRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  amount: { color: colors.text, fontSize: 38, fontWeight: '700' },
  amountMeta: { color: colors.textSub, fontSize: 13, marginBottom: 6 },
  chips: { flexDirection: 'row', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: colors.cardSelected, borderColor: colors.accent },
  chipText: { color: colors.textSub, fontSize: 13 },
  chipTextActive: { color: colors.text, fontWeight: '600' },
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
  body: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  qrBox: { width: 80, height: 80, gap: 3 },
  qrRow: { flex: 1, flexDirection: 'row', gap: 3 },
  qrCell: { flex: 1, backgroundColor: colors.border, borderRadius: 1 },
  bodyInfo: { flex: 1, gap: 8 },
  upiAmount: { color: colors.text, fontSize: 28, fontWeight: '700' },
  upiDesc: { color: colors.textSub, fontSize: 13, lineHeight: 19 },
  simulateBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  simulateBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
});
