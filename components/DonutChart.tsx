import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, fonts } from '../lib/theme';
import type { Category } from '../lib/sampleData';

interface DonutChartProps {
  categories: Category[];
  size?: number;
  centerAmount: string;
  centerLabel: string;
}

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const span = endDeg - startDeg;
  if (span >= 360) {
    // Full circle — use two half-arcs
    const top = polarToXY(cx, cy, r, startDeg);
    const mid = polarToXY(cx, cy, r, startDeg + 180);
    return [
      `M ${top.x} ${top.y}`,
      `A ${r} ${r} 0 1 1 ${mid.x} ${mid.y}`,
      `A ${r} ${r} 0 1 1 ${top.x} ${top.y}`,
      'Z',
    ].join(' ');
  }
  const start = polarToXY(cx, cy, r, startDeg);
  const end = polarToXY(cx, cy, r, endDeg);
  const largeArc = span > 180 ? 1 : 0;
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

export function DonutChart({ categories, size = 130, centerAmount, centerLabel }: DonutChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2;
  const insetPx = (22 / 130) * size;
  const innerR = outerR - insetPx;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        {categories.map((cat) => (
          <Path
            key={cat.name}
            d={arcPath(cx, cy, outerR, cat.startDeg, cat.endDeg)}
            fill={cat.color}
          />
        ))}
        {/* Inner white circle */}
        <Circle cx={cx} cy={cy} r={innerR} fill={colors.white} />
      </Svg>
      {/* Center label — absolute over SVG */}
      <View style={[StyleSheet.absoluteFillObject, styles.center]}>
        <Text style={styles.amount}>{centerAmount}</Text>
        <Text style={styles.label}>{centerLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 13,
    fontFamily: fonts.monoSemiBold,
    color: colors.navy,
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 8.5,
    fontFamily: fonts.mono,
    color: colors.lightGray,
    marginTop: 1,
  },
});
