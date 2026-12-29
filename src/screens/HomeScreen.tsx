import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'payments', label: 'Payments' },
  { id: 'auctions', label: 'Auctions' },
  { id: 'alerts', label: 'Alerts' },
  { id: 'profile', label: 'Profile' },
];

function QRIcon() {
  const pattern = [
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
  ];
  return (
    <View style={qr.grid}>
      {pattern.map((row, ri) => (
        <View key={ri} style={qr.row}>
          {row.map((cell, ci) => (
            <View key={ci} style={[qr.cell, cell ? qr.filled : qr.empty]} />
          ))}
        </View>
      ))}
    </View>
  );
}

const qr = StyleSheet.create({
  grid: { gap: 4 },
  row: { flexDirection: 'row', gap: 4 },
  cell: { width: 10, height: 10, borderRadius: 2 },
  filled: { backgroundColor: colors.textSub },
  empty: { backgroundColor: 'transparent' },
});

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <QRIcon />
        <Text style={styles.emptyTitle}>You haven't joined a chit yet</Text>
        <Text style={styles.emptyDesc}>
          Ask your agent to add this number, or scan the invite QR from their
          WhatsApp message. It appears here the second they add you.
        </Text>
        <TouchableOpacity style={styles.scanButton} activeOpacity={0.8}>
          <Text style={styles.scanButtonText}>Scan invite QR</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.phoneLink}>Enter agent's phone number</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => setActiveTab(tab.id)}
            activeOpacity={0.7}>
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.id && styles.tabLabelActive,
              ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  emptyDesc: {
    fontSize: 14,
    color: colors.textSub,
    textAlign: 'center',
    lineHeight: 20,
  },
  scanButton: {
    borderWidth: 1,
    borderColor: colors.borderAccent,
    borderRadius: 12,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  scanButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  phoneLink: {
    color: colors.accent,
    fontSize: 14,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bg,
    paddingTop: 12,
    paddingBottom: 24,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 11,
    color: colors.textSub,
  },
  tabLabelActive: {
    color: colors.accent,
    fontWeight: '600',
  },
});
