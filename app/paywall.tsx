import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, radius, shadows } from '../lib/theme';
import { Lock, CheckmarkSm } from '../components/Icons';

const FEATURES = [
  'Full category breakdown',
  'Your biggest spending patterns',
  'See exactly where the month went',
];

export default function PaywallScreen() {
  const router = useRouter();

  const handleUnlock = () => {
    // Stub: unlocks immediately — isolate here for real MTN MoMo API later
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Blurred report preview */}
        <View style={styles.previewOuter}>
          <View style={styles.blurred} pointerEvents="none">
            <Text style={styles.previewLabel}>YOUR REPORT · MAY 2026</Text>
            <View style={styles.previewCards}>
              {['Money in\n162,100', 'Money out\n182,450', 'Net\n−20,350'].map((t, i) => (
                <View key={i} style={[styles.previewCard, i === 2 && styles.previewCardRed]}>
                  <Text style={styles.previewCardText}>{t}</Text>
                </View>
              ))}
            </View>
            {/* Mini donut placeholder */}
            <View style={styles.previewDonutRow}>
              <View style={styles.previewDonut} />
              <View style={styles.previewLegend}>
                {[90, 70, 80].map((w, i) => (
                  <View key={i} style={[styles.previewLine, { width: `${w}%` }]} />
                ))}
              </View>
            </View>
          </View>

          {/* Lock overlay */}
          <View style={styles.lockOverlay} pointerEvents="none">
            <View style={styles.lockBadge}>
              <Lock size={24} color={colors.white} strokeWidth={1.8} />
            </View>
          </View>
        </View>

        {/* Copy */}
        <View style={styles.copy}>
          <Text style={styles.headline}>Your May report is ready.</Text>
          <Text style={styles.sub}>
            A clear, honest breakdown of where your money went this month.
          </Text>

          {/* Feature list */}
          <View style={styles.features}>
            {FEATURES.map((f) => (
              <View key={f} style={styles.featureRow}>
                <View style={styles.featureCheck}>
                  <CheckmarkSm size={12} color={colors.navy} strokeWidth={3} />
                </View>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          {/* CTA */}
          <TouchableOpacity style={styles.cta} onPress={handleUnlock} activeOpacity={0.85}>
            <Text style={styles.ctaText}>
              {'Unlock for '}
              <Text style={styles.ctaAmount}>1,000</Text>
              {' RWF'}
            </Text>
          </TouchableOpacity>

          {/* Payment badge */}
          <View style={styles.payBadgeRow}>
            <Text style={styles.payWith}>Pay with</Text>
            <View style={styles.momoBadge}>
              <View style={styles.momoDot} />
              <Text style={styles.momoText}>MoMo</Text>
            </View>
            <Text style={styles.payWith}>MTN Mobile Money</Text>
          </View>

          <Text style={styles.footer}>One-time payment · No subscription · Cancel nothing</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  scroll: { flexGrow: 1 },

  previewOuter: { position: 'relative', padding: 16, paddingBottom: 4 },
  blurred: { opacity: 0.22 },
  previewLabel: {
    fontSize: 11.5,
    letterSpacing: 1.2,
    color: colors.lightGray,
    fontFamily: fonts.monoSemiBold,
    marginBottom: 12,
  },
  previewCards: { flexDirection: 'row', gap: 9 },
  previewCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lighterBorder,
    borderRadius: 14,
    padding: 12,
  },
  previewCardRed: { borderColor: colors.redBorder, backgroundColor: colors.lightRed },
  previewCardText: { fontSize: 12, fontFamily: fonts.mono, color: colors.darkText },
  previewDonutRow: {
    borderWidth: 1,
    borderColor: colors.lighterBorder,
    borderRadius: 16,
    padding: 16,
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  previewDonut: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#cdddea' },
  previewLegend: { flex: 1, gap: 8 },
  previewLine: { height: 9, backgroundColor: '#eef0f2', borderRadius: 5 },

  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.ring,
  },

  copy: { paddingHorizontal: 24, paddingBottom: 26, marginTop: 8 },
  headline: { fontSize: 24, fontFamily: fonts.sansBold, letterSpacing: -0.6, color: colors.darkText },
  sub: { fontSize: 14.5, color: colors.gray, marginTop: 7, lineHeight: 21, fontFamily: fonts.sans },

  features: { marginTop: 22, marginBottom: 8, gap: 15 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.lightNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: { fontSize: 14.5, color: '#2a2e34', fontFamily: fonts.sans },

  cta: {
    height: 58,
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    ...shadows.cta,
  },
  ctaText: { fontSize: 16.5, fontFamily: fonts.sansSemiBold, color: colors.white },
  ctaAmount: { fontFamily: fonts.monoSemiBold },

  payBadgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 15 },
  payWith: { fontSize: 12.5, color: colors.lightGray, fontFamily: fonts.sans },
  momoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.yellow,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9,
  },
  momoDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#1a1a1a' },
  momoText: { fontSize: 13, fontFamily: fonts.sansBold, color: '#1a1a1a' },

  footer: { textAlign: 'center', fontSize: 11.5, color: colors.muted, marginTop: 12, fontFamily: fonts.sans },
});
