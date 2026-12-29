import React, { useRef } from 'react';
import { View, StyleSheet, PanResponder } from 'react-native';
import colors from '../theme/colors';

interface Props {
  min: number;
  max: number;
  value: number;
  step?: number;
  onChange: (value: number) => void;
}

export default function BidSlider({ min, max, value, step = 500, onChange }: Props) {
  const trackRef = useRef<any>(null);
  const trackInfo = useRef({ x: 0, width: 0 });

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        trackRef.current?.measure(
          (_: number, __: number, w: number, ___: number, px: number) => {
            trackInfo.current = { x: px, width: w };
          },
        );
      },
      onPanResponderMove: (_e, gs) => {
        const { x, width } = trackInfo.current;
        if (!width) return;
        const pct = Math.min(1, Math.max(0, (gs.moveX - x) / width));
        const raw = min + pct * (max - min);
        onChange(Math.round(raw / step) * step);
      },
    })
  ).current;

  const pct = Math.min(1, Math.max(0, (value - min) / (max - min)));

  return (
    <View ref={trackRef} style={styles.track} {...responder.panHandlers}>
      <View style={[styles.fill, { flex: Math.max(0.001, pct) }]} />
      <View style={styles.thumb} />
      <View style={[styles.empty, { flex: Math.max(0.001, 1 - pct) }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', alignItems: 'center', height: 32 },
  fill: {
    height: 4,
    backgroundColor: colors.accent,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent,
  },
  empty: {
    height: 4,
    backgroundColor: colors.border,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
});
