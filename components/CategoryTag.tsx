import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

interface CategoryTagProps {
  label: string;
  size?: 'sm' | 'md';
}

export function CategoryTag({ label, size = 'md' }: CategoryTagProps) {
  return (
    <View style={styles.tag}>
      <Text style={[styles.text, size === 'sm' && styles.textSm]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    backgroundColor: colors.rowDivider,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  text: {
    fontSize: 11,
    fontFamily: fonts.sansMedium,
    color: colors.mediumGray,
  },
  textSm: {
    fontSize: 10,
  },
});
