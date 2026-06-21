import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, radius } from '../lib/theme';

interface InsightCardProps {
  label: string;
  children: React.ReactNode;
}

export function InsightCard({ label, children }: InsightCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.body}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.warmTan,
    borderWidth: 1,
    borderColor: colors.tanBorder,
    borderRadius: radius.xl,
    padding: 17,
  },
  label: {
    fontSize: 11,
    letterSpacing: 1.6,
    fontFamily: fonts.monoSemiBold,
    color: colors.tanLabel,
    marginBottom: 9,
  },
  body: {
    fontSize: 15.5,
    lineHeight: 24,
    color: colors.charcoal,
    fontFamily: fonts.sans,
  },
});
