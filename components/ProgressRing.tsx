import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, fonts } from '../lib/theme';

interface ProgressRingProps {
  progress: number; // 0–100
  size?: number;
  count: number;
  total?: number;
}

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function sweepPath(cx: number, cy: number, r: number, pct: number): string {
  if (pct <= 0) return '';
  if (pct >= 100) {
    const top = polarToXY(cx, cy, r, 0);
    const mid = polarToXY(cx, cy, r, 180);
    return [
      `M ${top.x} ${top.y}`,
      `A ${r} ${r} 0 1 1 ${mid.x} ${mid.y}`,
      `A ${r} ${r} 0 1 1 ${top.x} ${top.y}`,
      'Z',
    ].join(' ');
  }
  const endDeg = (pct / 100) * 360;
  const start = polarToXY(cx, cy, r, 0);
  const end = polarToXY(cx, cy, r, endDeg);
  const largeArc = endDeg > 180 ? 1 : 0;
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

export function ProgressRing({ progress, size = 176, count, total = 75 }: ProgressRingProps) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2;
  const innerSize = (142 / 176) * size;
  const innerR = innerSize / 2;

  const pct = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        {/* Background track */}
        <Circle cx={cx} cy={cy} r={outerR} fill="#e9ecef" />
        {/* Progress fill */}
        {pct > 0 && (
          <Path d={sweepPath(cx, cy, outerR, pct)} fill={colors.navy} />
        )}
        {/* Inner white circle */}
        <Circle cx={cx} cy={cy} r={innerR} fill={colors.white} />
      </Svg>
      <View style={[StyleSheet.absoluteFillObject, styles.center]}>
        <View style={styles.pctRow}>
          <Text style={styles.pctNum}>{pct}</Text>
          <Text style={styles.pctSign}>%</Text>
        </View>
        <Text style={styles.count}>
          {count} of {total}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pctRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  pctNum: {
    fontSize: 40,
    fontFamily: fonts.monoSemiBold,
    color: colors.navy,
    lineHeight: 44,
    letterSpacing: -1,
  },
  pctSign: {
    fontSize: 18,
    fontFamily: fonts.monoSemiBold,
    color: colors.navy,
    lineHeight: 36,
  },
  count: {
    fontSize: 12.5,
    fontFamily: fonts.mono,
    color: colors.lightGray,
    marginTop: 2,
  },
});
