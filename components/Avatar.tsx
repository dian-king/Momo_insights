import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

interface AvatarProps {
  initial: string;
  size?: number;
  fontSize?: number;
  bg?: string;
}

export function Avatar({ initial, size = 42, fontSize = 15, bg = colors.lightNavy }: AvatarProps) {
  return (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.text, { fontSize }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.navy,
    fontFamily: fonts.sansBold,
  },
});
