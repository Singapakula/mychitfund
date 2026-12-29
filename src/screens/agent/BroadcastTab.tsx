import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

type Template = 'meeting' | 'auction' | 'reminder';
type Scope = 'all' | 'kphb';

const TEMPLATES: { key: Template; label: string; message: string }[] = [
  {
    key: 'meeting',
    label: 'Meeting tomorrow',
    message:
      'Namaskaram. KPHB 1L Chit members — monthly meeting tomorrow (Sep 4) at 6:00 pm, Kukatpally branch. Please bring your passbook. — Srinivas Rao',
  },
  {
    key: 'auction',
    label: 'Auction opens today',
    message:
      'Namaskaram. KPHB 1L Chit bidding is now open. Place your bid before 8:00 pm today. — Srinivas Rao',
  },
  {
    key: 'reminder',
    label: 'Payment reminder',
    message:
      'Namaskaram. This is a reminder that your monthly installment is due by Sep 5. Please pay on time to avoid an overdue mark. — Srinivas Rao',
  },
];

export default function BroadcastTab() {
  const [template, setTemplate] = useState<Template>('meeting');
  const [scope, setScope] = useState<Scope>('kphb');

  const active = TEMPLATES.find((t) => t.key === template)!;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Broadcast</Text>

        {/* Template chips */}
        <View style={styles.chips}>
          {TEMPLATES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[styles.chip, template === t.key && styles.chipActive]}
              onPress={() => setTemplate(t.key)}
              activeOpacity={0.8}>
              <Text style={[styles.chipText, template === t.key && styles.chipTextActive]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Message preview */}
        <View style={styles.messageCard}>
          <Text style={styles.messageLabel}>MESSAGE</Text>
          <Text style={styles.messageText}>{active.message}</Text>
          <View style={styles.reachRow}>
            <View style={styles.reachDot} />
            <Text style={styles.reachText}>18 in-app · 2 by WhatsApp fallback</Text>
          </View>
        </View>

        {/* Scope selector */}
        <View style={styles.scopeRow}>
          <TouchableOpacity
            style={[styles.scopeBtn, scope === 'all' && styles.scopeBtnActive]}
            onPress={() => setScope('all')}
            activeOpacity={0.8}>
            <Text style={[styles.scopeBtnText, scope === 'all' && styles.scopeBtnTextActive]}>
              All 3 groups
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.scopeBtn, scope === 'kphb' && styles.scopeBtnActive]}
            onPress={() => setScope('kphb')}
            activeOpacity={0.8}>
            <Text style={[styles.scopeBtnText, scope === 'kphb' && styles.scopeBtnTextActive]}>
              KPHB 1L only
            </Text>
          </TouchableOpacity>
        </View>

        {/* Send button */}
        <TouchableOpacity style={styles.sendBtn} activeOpacity={0.8}>
          <Text style={styles.sendBtnText}>
            Send to {scope === 'kphb' ? '20' : '50'} members
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 14 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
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
  messageCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  messageLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  messageText: { color: colors.text, fontSize: 14, lineHeight: 22 },
  reachRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  reachDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4CAF50' },
  reachText: { color: colors.textSub, fontSize: 13 },
  scopeRow: { flexDirection: 'row', gap: 10 },
  scopeBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  scopeBtnActive: { backgroundColor: colors.cardSelected, borderColor: colors.accent },
  scopeBtnText: { color: colors.textSub, fontSize: 14 },
  scopeBtnTextActive: { color: colors.text, fontWeight: '600' },
  sendBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  sendBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
});
