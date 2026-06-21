import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useStore } from '../../lib/store';
import { MERCHANTS } from '../../lib/sampleData';
import { Avatar } from '../../components/Avatar';
import { CategoryTag } from '../../components/CategoryTag';
import { colors, fonts, radius } from '../../lib/theme';

export default function CategoriesScreen() {
  const merchantTags = useStore((s) => s.merchantTags);

  const displayMerchants = MERCHANTS.map((m) => ({
    ...m,
    category: merchantTags[m.name] ?? m.category,
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={styles.overline}>MERCHANT TAGS</Text>
          <Text style={styles.headline}>Categories</Text>
        </View>

        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>
            Tag a merchant once and MoMo Insights remembers. You won't be asked again next month.
          </Text>
        </View>

        {displayMerchants.map((m, i) => (
          <View
            key={m.name}
            style={[styles.row, i < displayMerchants.length - 1 && styles.rowBorder]}
          >
            <Avatar initial={m.initial} size={38} fontSize={14} />
            <View style={styles.name}>
              <Text style={styles.nameText}>{m.name}</Text>
            </View>
            <CategoryTag label={m.category} size="md" />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: 20, paddingBottom: 18 },

  headerBlock: { marginTop: 6, marginBottom: 16 },
  overline: { fontSize: 11.5, letterSpacing: 1.4, color: colors.lightGray, fontFamily: fonts.monoSemiBold },
  headline: { fontSize: 27, fontFamily: fonts.sansBold, letterSpacing: -0.6, marginTop: 3 },

  infoBanner: {
    backgroundColor: colors.lightNavy,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 18,
  },
  infoText: { fontSize: 13, color: '#2e4258', lineHeight: 19.5, fontFamily: fonts.sans },

  row: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13, paddingHorizontal: 2 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.rowDivider },
  name: { flex: 1 },
  nameText: { fontSize: 14.5, fontFamily: fonts.sansSemiBold },
});
