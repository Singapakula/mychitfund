import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { GroupsStackParamList } from '../../navigation/GroupsStack';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

type GroupsNav = NativeStackNavigationProp<GroupsStackParamList>;

const GROUPS = [
  { name: 'KPHB 1L Chit', sub: '20 members · month 8 · ₹1L', statusLabel: 'Auction live', statusColor: '#D4A017' },
  { name: 'Nizampet 2L Chit', sub: '20 members · month 14 · ₹2L', statusLabel: 'On track', statusColor: '#4CAF50' },
  { name: 'Bachupally 50k Chit', sub: '10 members · month 2 · ₹50k', statusLabel: '4 overdue', statusColor: '#E05555' },
];

function GroupCard({ name, sub, statusLabel, statusColor }: typeof GROUPS[0]) {
  const navigation = useNavigation<GroupsNav>();
  return (
    <View style={styles.groupCard}>
      <View style={styles.groupHeader}>
        <View style={styles.groupInfo}>
          <Text style={styles.groupName}>{name}</Text>
          <Text style={styles.groupSub}>{sub}</Text>
        </View>
        <Text style={[styles.groupStatus, { color: statusColor }]}>{statusLabel}</Text>
      </View>
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Members', { chitName: name })} activeOpacity={0.8}>
          <Text style={styles.actionBtnText}>Members</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
          <Text style={styles.actionBtnText}>Collect</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
          <Text style={styles.actionBtnText}>Auction</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function GroupsTab() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Groups</Text>
          <Text style={styles.titleMeta}>3 running</Text>
        </View>

        {GROUPS.map((g) => (
          <GroupCard key={g.name} {...g} />
        ))}

        <TouchableOpacity style={styles.createBtn} activeOpacity={0.8}>
          <Text style={styles.createBtnText}>Create a group</Text>
        </TouchableOpacity>

        {/* Invite QR card */}
        <View style={styles.qrCard}>
          <View style={styles.qrBox}>
            {/* Checkerboard placeholder */}
            {[0, 1, 2, 3].map((row) => (
              <View key={row} style={styles.qrRow}>
                {[0, 1, 2, 3].map((col) => (
                  <View
                    key={col}
                    style={[
                      styles.qrCell,
                      (row + col) % 2 === 0 && { backgroundColor: colors.text },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>
          <View style={styles.qrInfo}>
            <Text style={styles.qrTitle}>Invite QR — KPHB 1L Chit</Text>
            <Text style={styles.qrDesc}>
              Share in WhatsApp. Members who scan are auto-linked on OTP login.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  titleMeta: { color: colors.textSub, fontSize: 14 },
  groupCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 12,
  },
  groupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  groupInfo: { flex: 1, gap: 3 },
  groupName: { color: colors.text, fontSize: 16, fontWeight: '600' },
  groupSub: { color: colors.textSub, fontSize: 13 },
  groupStatus: { fontSize: 13, fontWeight: '500' },
  btnRow: { flexDirection: 'row', gap: 8 },
  actionBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  actionBtnText: { color: colors.text, fontSize: 13, fontWeight: '500' },
  createBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  createBtnText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  qrCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qrBox: {
    width: 60,
    height: 60,
    gap: 2,
  },
  qrRow: { flex: 1, flexDirection: 'row', gap: 2 },
  qrCell: {
    flex: 1,
    backgroundColor: colors.border,
    borderRadius: 1,
  },
  qrInfo: { flex: 1, gap: 4 },
  qrTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
  qrDesc: { color: colors.textSub, fontSize: 12, lineHeight: 17 },
});
