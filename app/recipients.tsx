import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MAY_REPORT, formatRwf } from '../lib/sampleData';
import { Avatar } from '../components/Avatar';
import { CategoryTag } from '../components/CategoryTag';
import { ChevronLeft } from '../components/Icons';
import { colors, fonts } from '../lib/theme';

export default function RecipientsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ChevronLeft size={18} color={colors.darkText} strokeWidth={2.2} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Who you paid most</Text>
          <Text style={styles.subtitle}>May 2026 · 6 people</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {MAY_REPORT.recipients.map((r, i) => (
          <View
            key={r.name}
            style={[styles.row, i < MAY_REPORT.recipients.length - 1 && styles.rowBorder]}
          >
            <Avatar initial={r.initial} size={42} fontSize={15} />
            <View style={styles.info}>
              <Text style={styles.name}>{r.name}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.meta}>{r.payments} payments · </Text>
                <CategoryTag label={r.category} />
              </View>
            </View>
            <View style={styles.amtBlock}>
              <Text style={styles.amount}>{formatRwf(r.amount)}</Text>
              <Text style={styles.unit}>RWF</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightBorder,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.navBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontFamily: fonts.sansBold, letterSpacing: -0.3 },
  subtitle: { fontSize: 12.5, color: colors.gray, fontFamily: fonts.sans, marginTop: 1 },

  scroll: { flex: 1 },
  list: { paddingHorizontal: 18, paddingVertical: 6 },

  row: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13, paddingHorizontal: 2 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.rowDivider },
  info: { flex: 1, minWidth: 0 },
  name: { fontSize: 15, fontFamily: fonts.sansSemiBold },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  meta: { fontSize: 12.5, color: colors.gray, fontFamily: fonts.sans },
  amtBlock: { alignItems: 'flex-end' },
  amount: { fontSize: 15, fontFamily: fonts.monoSemiBold },
  unit: { fontSize: 10, color: '#b0b5bc', fontFamily: fonts.mono },
});
