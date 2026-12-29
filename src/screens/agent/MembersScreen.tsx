import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { GroupsStackParamList } from '../../navigation/GroupsStack';
import AgentHeader from '../../components/AgentHeader';
import colors from '../../theme/colors';

type Nav = NativeStackNavigationProp<GroupsStackParamList>;
type Route = RouteProp<GroupsStackParamList, 'Members'>;

const MEMBERS = [
  { initials: 'RK', name: 'Ravi Kumar',   phone: '+91 98490 •••• 12', sub: '7 of 8 paid', status: 'In app',      statusColor: '#4CAF50' },
  { initials: 'SR', name: 'Sunita Reddy', phone: '+91 99123 •••• 40', sub: '8 of 8 paid', status: 'In app',      statusColor: '#4CAF50' },
  { initials: 'IS', name: 'Imran Shaikh', phone: '+91 70931 •••• 07', sub: '6 of 8 paid', status: 'In app',      statusColor: '#4CAF50' },
  { initials: '..', name: '',              phone: '+91 96420 •••• 88', sub: '0 of 8 paid · no account yet', status: 'Invite sent', statusColor: '#D4A017' },
  { initials: 'KB', name: 'Kiran Babu',   phone: '+91 90003 •••• 21', sub: '8 of 8 paid', status: 'In app',      statusColor: '#4CAF50' },
];

export default function MembersScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const [phone, setPhone] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AgentHeader />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Page header */}
        <View style={styles.pageHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.pageTitle}>Members</Text>
            <Text style={styles.pageSub}>{route.params.chitName} · 20 members · 1 awaiting install</Text>
          </View>
        </View>

        {/* Add by phone */}
        <Text style={styles.addLabel}>ADD BY PHONE NUMBER</Text>
        <View style={styles.addRow}>
          <View style={styles.countryCode}>
            <Text style={styles.countryText}>+91</Text>
          </View>
          <TextInput
            style={styles.phoneInput}
            placeholder="98765 43210"
            placeholderTextColor={colors.textSub}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Import buttons */}
        <View style={styles.importRow}>
          <TouchableOpacity style={styles.importBtn} activeOpacity={0.8}>
            <Text style={styles.importBtnText}>⊡  From contacts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.importBtn} activeOpacity={0.8}>
            <Text style={styles.importBtnText}>⊟  CSV upload</Text>
          </TouchableOpacity>
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>14 numbers picked · 9 already have the app</Text>
          <Text style={styles.infoDesc}>
            The 9 existing users are linked instantly and get a push. The other 5 receive the invite SMS — add them now, chase nobody.
          </Text>
        </View>

        {/* Member list */}
        {MEMBERS.map((m, i) => (
          <TouchableOpacity
            key={i}
            style={styles.memberRow}
            onPress={() => navigation.navigate('MemberDetail', { name: m.name || m.phone, initials: m.initials })}
            activeOpacity={0.8}>
            <View style={styles.memberAvatar}>
              <Text style={styles.memberAvatarText}>{m.initials}</Text>
            </View>
            <View style={styles.memberInfo}>
              {m.name ? <Text style={styles.memberName}>{m.name}</Text> : null}
              <Text style={m.name ? styles.memberPhone : styles.memberName}>{m.phone}</Text>
              <Text style={styles.memberSub}>{m.sub}</Text>
            </View>
            <Text style={[styles.memberStatus, { color: m.statusColor }]}>{m.status}</Text>
            <TouchableOpacity
              style={styles.dotsBtn}
              onPress={() => navigation.navigate('MemberDetail', { name: m.name || m.phone, initials: m.initials })}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              activeOpacity={0.7}>
              <Text style={styles.dotsText}>⋮</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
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
  pageTitle: { color: colors.text, fontSize: 22, fontWeight: '700' },
  pageSub: { color: colors.textSub, fontSize: 12, marginTop: 2 },
  addLabel: { color: colors.textSub, fontSize: 11, fontWeight: '700', letterSpacing: 0.8, marginTop: 4 },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countryCode: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  countryText: { color: colors.text, fontSize: 15 },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: colors.text,
    fontSize: 15,
  },
  addBtn: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  addBtnText: { color: colors.accent, fontSize: 15, fontWeight: '600' },
  importRow: { flexDirection: 'row', gap: 10 },
  importBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  importBtnText: { color: colors.text, fontSize: 13 },
  infoCard: {
    backgroundColor: colors.cardSelected,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderAccent,
    padding: 14,
    gap: 8,
  },
  infoTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
  infoDesc: { color: colors.textSub, fontSize: 13, lineHeight: 19 },
  memberRow: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  memberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.cardSelected,
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberAvatarText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  memberInfo: { flex: 1, gap: 2 },
  memberName: { color: colors.text, fontSize: 14, fontWeight: '600' },
  memberPhone: { color: colors.textSub, fontSize: 13 },
  memberSub: { color: colors.textSub, fontSize: 12 },
  memberStatus: { fontSize: 13, fontWeight: '500' },
  dotsBtn: { padding: 4 },
  dotsText: { color: colors.textSub, fontSize: 20 },
});
