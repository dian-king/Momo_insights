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
import { InsightCard } from '../components/InsightCard';
import { ChevronLeft } from '../components/Icons';
import { colors, fonts } from '../lib/theme';

export default function ByWeekScreen() {
  const router = useRouter();
  const weeks = MAY_REPORT.weeks;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ChevronLeft size={18} color={colors.darkText} strokeWidth={2.2} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Spending by week</Text>
          <Text style={styles.subtitle}>{formatRwf(MAY_REPORT.moneyOut)} RWF out across 5 weeks</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Bar chart */}
        <View style={styles.chartArea}>
          {weeks.map((w) => (
            <View key={w.label} style={styles.bar}>
              <Text style={[styles.barAmt, w.isPeak && styles.barAmtPeak]}>
                {(w.amount / 1000).toFixed(1)}k
              </Text>
              <View
                style={[
                  styles.barFill,
                  { height: w.barHeight, backgroundColor: w.isPeak ? colors.navy : '#cdddea' },
                ]}
              />
            </View>
          ))}
        </View>

        {/* Week labels */}
        <View style={styles.labelsRow}>
          {weeks.map((w) => (
            <Text
              key={w.label}
              style={[styles.weekLabel, w.isPeak && styles.weekLabelPeak]}
            >
              {w.label}
            </Text>
          ))}
        </View>

        {/* Insight */}
        <View style={styles.insightWrap}>
          <InsightCard label="WEEK 4">
            {'Week 4 was your biggest spending week — mostly one '}
            <Text style={{ fontFamily: fonts.monoSemiBold }}>38,500 RWF</Text>
            {' payment to Mokash.'}
          </InsightCard>
        </View>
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

  content: { paddingHorizontal: 22, paddingTop: 24, paddingBottom: 16 },

  chartArea: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, height: 184 },
  bar: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 8, height: '100%' },
  barAmt: { fontSize: 11, fontFamily: fonts.mono, color: colors.lightGray },
  barAmtPeak: { color: colors.navy, fontFamily: fonts.monoSemiBold },
  barFill: { width: '100%', borderTopLeftRadius: 7, borderTopRightRadius: 7 },

  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.lighterBorder,
    paddingTop: 10,
  },
  weekLabel: { flex: 1, textAlign: 'center', fontSize: 11.5, color: colors.gray, fontFamily: fonts.sans },
  weekLabelPeak: { color: colors.navy, fontFamily: fonts.sansSemiBold },

  insightWrap: { marginTop: 22 },
});
