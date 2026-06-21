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
import { MAY_REPORT, formatRwf } from '../../lib/sampleData';
import { DonutChart } from '../../components/DonutChart';
import { Avatar } from '../../components/Avatar';
import { InsightCard } from '../../components/InsightCard';
import { ChevronRight } from '../../components/Icons';
import { colors, fonts, radius } from '../../lib/theme';

export default function HomeScreen() {
  const router = useRouter();
  const r = MAY_REPORT;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.overline}>YOUR REPORT</Text>
            <Text style={styles.headline}>May 2026</Text>
          </View>
          <Avatar initial="Mu" size={40} fontSize={14} />
        </View>

        {/* Stat cards */}
        <View style={styles.statRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Money in</Text>
            <Text style={styles.statAmount}>{formatRwf(r.moneyIn)}</Text>
            <Text style={styles.statUnit}>RWF</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Money out</Text>
            <Text style={styles.statAmount}>{formatRwf(r.moneyOut)}</Text>
            <Text style={styles.statUnit}>RWF</Text>
          </View>
          <View style={[styles.statCard, styles.statCardRed]}>
            <Text style={[styles.statLabel, { color: colors.redLabel }]}>Net</Text>
            <Text style={[styles.statAmount, { color: colors.red }]}>−{formatRwf(Math.abs(r.net))}</Text>
            <Text style={[styles.statUnit, { color: '#cf9b94' }]}>RWF</Text>
          </View>
        </View>

        {/* Fees row */}
        <View style={styles.feesRow}>
          <Text style={styles.feesLabel}>Fees paid this month</Text>
          <Text style={styles.feesAmount}>{formatRwf(r.fees)} RWF</Text>
        </View>

        {/* Donut section */}
        <View style={styles.donutCard}>
          <Text style={styles.donutTitle}>Where it went</Text>
          <View style={styles.donutRow}>
            <DonutChart
              categories={r.categories}
              size={130}
              centerAmount={formatRwf(r.moneyOut)}
              centerLabel="RWF OUT"
            />
            <View style={styles.legend}>
              {r.categories.map((cat) => (
                <View key={cat.name} style={styles.legendRow}>
                  <View style={[styles.legendDot, { backgroundColor: cat.color, borderWidth: cat.name === 'Fuel' ? 1 : 0, borderColor: '#e2e8ee' }]} />
                  <Text style={styles.legendName} numberOfLines={1}>
                    {cat.name}{' '}
                    <Text style={styles.legendPct}>{cat.pct}%</Text>
                  </Text>
                  <Text style={styles.legendAmt}>{formatRwf(cat.amount)}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* The Big One */}
        <View style={styles.insightWrap}>
          <InsightCard label="THE BIG ONE">
            {'Without your 2 Mokash loan repayments '}
            <Text style={{ fontFamily: fonts.monoSemiBold }}>(38,150 RWF)</Text>
            {', your month would have closed '}
            <Text style={{ color: colors.green, fontFamily: fonts.monoBold }}>+17,800 RWF</Text>
            {' positive.'}
          </InsightCard>
        </View>

        {/* Drill-down cards */}
        <TouchableOpacity
          style={styles.drillCard}
          onPress={() => router.push('/recipients')}
          activeOpacity={0.7}
        >
          <View style={styles.avatarStack}>
            <Avatar initial="M" size={34} fontSize={13} />
            <View style={{ marginLeft: -12 }}>
              <Avatar initial="P" size={34} fontSize={13} bg="#dde6ef" />
            </View>
          </View>
          <View style={styles.drillInfo}>
            <Text style={styles.drillTitle}>Who you paid most</Text>
            <Text style={styles.drillSub}>Mokash, Patricie &amp; 4 others</Text>
          </View>
          <ChevronRight />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drillCard}
          onPress={() => router.push('/byweek')}
          activeOpacity={0.7}
        >
          <View style={styles.miniChart}>
            {[{ h: 14, active: false }, { h: 19, active: false }, { h: 12, active: false }, { h: 30, active: true }, { h: 9, active: false }].map((b, i) => (
              <View
                key={i}
                style={{
                  width: 6,
                  height: b.h,
                  backgroundColor: b.active ? colors.navy : '#b9d2e3',
                  borderRadius: 2,
                }}
              />
            ))}
          </View>
          <View style={styles.drillInfo}>
            <Text style={styles.drillTitle}>Spending by week</Text>
            <Text style={styles.drillSub}>Week 4 was your biggest</Text>
          </View>
          <ChevronRight />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 18 },

  header: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 6, marginBottom: 18 },
  overline: { fontSize: 11.5, letterSpacing: 1.4, color: colors.lightGray, fontFamily: fonts.monoSemiBold },
  headline: { fontSize: 27, fontFamily: fonts.sansBold, letterSpacing: -0.6, marginTop: 3 },

  statRow: { flexDirection: 'row', gap: 9, marginBottom: 11 },
  statCard: { flex: 1, borderWidth: 1, borderColor: colors.lighterBorder, borderRadius: 15, padding: 13 },
  statCardRed: { borderColor: colors.redBorder, backgroundColor: colors.lightRed },
  statLabel: { fontSize: 11.5, color: colors.gray, fontFamily: fonts.sansMedium },
  statAmount: { fontSize: 17, fontFamily: fonts.monoSemiBold, marginTop: 8, letterSpacing: -0.3, color: colors.darkText },
  statUnit: { fontSize: 10, color: '#b0b5bc', marginTop: 1, fontFamily: fonts.mono },

  feesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.lighterBorder,
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 20,
  },
  feesLabel: { fontSize: 13, color: colors.mediumGray, fontFamily: fonts.sans },
  feesAmount: { fontSize: 14, fontFamily: fonts.monoSemiBold },

  donutCard: { borderWidth: 1, borderColor: colors.lighterBorder, borderRadius: radius.xl, padding: 18, marginBottom: 14 },
  donutTitle: { fontSize: 15, fontFamily: fonts.sansSemiBold, marginBottom: 16 },
  donutRow: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  legend: { flex: 1, gap: 8.5 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 9, height: 9, borderRadius: 3, flexShrink: 0 },
  legendName: { flex: 1, fontSize: 12.5, fontFamily: fonts.sans, color: colors.darkText },
  legendPct: { color: '#aab0b7', fontFamily: fonts.sans },
  legendAmt: { fontSize: 12, fontFamily: fonts.mono, color: colors.mediumGray },

  insightWrap: { marginBottom: 14 },

  drillCard: {
    borderWidth: 1,
    borderColor: colors.lighterBorder,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.white,
    marginBottom: 11,
  },
  avatarStack: { flexDirection: 'row' },
  miniChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 30 },
  drillInfo: { flex: 1 },
  drillTitle: { fontSize: 14.5, fontFamily: fonts.sansSemiBold },
  drillSub: { fontSize: 12.5, color: colors.gray, marginTop: 2, fontFamily: fonts.sans },
});
