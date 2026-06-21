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
import { HISTORY, formatRwf } from '../../lib/sampleData';
import { colors, fonts, radius } from '../../lib/theme';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={styles.overline}>PAST MONTHS</Text>
          <Text style={styles.headline}>History</Text>
        </View>

        {HISTORY.map((entry) => {
          const isPositive = entry.net > 0;
          const netColor = isPositive ? colors.green : colors.red;
          const netLabel = isPositive ? `+${formatRwf(entry.net)}` : `−${formatRwf(Math.abs(entry.net))}`;

          if (entry.isCurrent) {
            return (
              <TouchableOpacity
                key={`${entry.month}-${entry.year}`}
                style={styles.currentCard}
                onPress={() => router.push('/(tabs)')}
                activeOpacity={0.7}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardMonth}>{entry.month} {entry.year}</Text>
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>CURRENT</Text>
                  </View>
                </View>
                <View style={styles.cardStats}>
                  <Text style={styles.statsText}>
                    in {formatRwf(entry.moneyIn)} · out {formatRwf(entry.moneyOut)}
                  </Text>
                  <Text style={[styles.netAmt, { color: netColor }]}>{netLabel}</Text>
                </View>
              </TouchableOpacity>
            );
          }

          return (
            <View key={`${entry.month}-${entry.year}`} style={styles.historyCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardMonth}>{entry.month} {entry.year}</Text>
              </View>
              <View style={styles.cardStats}>
                <Text style={styles.statsText}>
                  in {formatRwf(entry.moneyIn)} · out {formatRwf(entry.moneyOut)}
                </Text>
                <Text style={[styles.netAmt, { color: netColor }]}>{netLabel}</Text>
              </View>
            </View>
          );
        })}

        <Text style={styles.footer}>Re-scan any month from Settings</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: 20, paddingBottom: 18 },

  headerBlock: { marginTop: 6, marginBottom: 18 },
  overline: { fontSize: 11.5, letterSpacing: 1.4, color: colors.lightGray, fontFamily: fonts.monoSemiBold },
  headline: { fontSize: 27, fontFamily: fonts.sansBold, letterSpacing: -0.6, marginTop: 3 },

  currentCard: {
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: radius.lg,
    padding: 15,
    marginBottom: 11,
    backgroundColor: colors.white,
  },
  historyCard: {
    borderWidth: 1,
    borderColor: colors.lighterBorder,
    borderRadius: radius.lg,
    padding: 15,
    marginBottom: 11,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardMonth: { fontSize: 15.5, fontFamily: fonts.sansSemiBold },
  currentBadge: {
    backgroundColor: colors.lightNavy,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  currentBadgeText: { fontSize: 10.5, fontFamily: fonts.sansSemiBold, color: colors.navy },
  cardStats: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 },
  statsText: { fontSize: 12.5, color: colors.gray, fontFamily: fonts.mono },
  netAmt: { fontSize: 15, fontFamily: fonts.monoSemiBold },

  footer: { textAlign: 'center', fontSize: 12.5, color: '#b0b5bc', marginTop: 16, fontFamily: fonts.sans },
});
