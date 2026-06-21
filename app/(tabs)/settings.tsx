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
import { useStore } from '../../lib/store';
import { Lock, ChevronRight } from '../../components/Icons';
import { colors, fonts, radius } from '../../lib/theme';

const LANG_LABELS: Record<string, string> = { en: 'English', rw: 'Kinyarwanda', fr: 'Français' };

export default function SettingsScreen() {
  const router = useRouter();
  const { selectedLang, reset } = useStore();

  const handleRestart = () => {
    reset();
    router.replace('/onboarding');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={styles.overline}>PREFERENCES</Text>
          <Text style={styles.headline}>Settings</Text>
        </View>

        {/* Privacy banner */}
        <View style={styles.privacyBanner}>
          <View style={styles.lockIcon}>
            <Lock size={19} color={colors.white} strokeWidth={1.7} />
          </View>
          <View style={styles.privacyText}>
            <Text style={styles.privacyTitle}>Private by design</Text>
            <Text style={styles.privacyCopy}>
              Your messages are read on this device only. Nothing is ever uploaded.
            </Text>
          </View>
        </View>

        {/* Preference rows */}
        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Language</Text>
          <Text style={styles.prefValue}>{LANG_LABELS[selectedLang] ?? 'English'}</Text>
        </View>

        <View style={styles.prefRowBorder}>
          <Text style={styles.prefLabel}>Re-scan messages</Text>
          <ChevronRight size={18} color="#c2c7ce" strokeWidth={2.2} />
        </View>

        <View style={styles.prefRowBorder}>
          <Text style={styles.prefLabel}>Payment method</Text>
          <View style={styles.momoRow}>
            <View style={styles.momoBadge}>
              <Text style={styles.momoText}>MoMo</Text>
            </View>
            <ChevronRight size={18} color="#c2c7ce" strokeWidth={2.2} />
          </View>
        </View>

        <View style={styles.prefRowBorder}>
          <Text style={styles.prefLabel}>Notifications</Text>
          <ChevronRight size={18} color="#c2c7ce" strokeWidth={2.2} />
        </View>

        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>About MoMo Insights</Text>
          <Text style={styles.prefVersion}>v1.0</Text>
        </View>

        {/* Reset */}
        <TouchableOpacity style={styles.resetBtn} onPress={handleRestart} activeOpacity={0.7}>
          <Text style={styles.resetText}>Start the demo over</Text>
        </TouchableOpacity>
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

  privacyBanner: {
    backgroundColor: colors.lightNavy,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 18,
    flexDirection: 'row',
    gap: 13,
    alignItems: 'flex-start',
  },
  lockIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  privacyText: { flex: 1 },
  privacyTitle: { fontSize: 14.5, fontFamily: fonts.sansSemiBold, color: colors.darkNavy },
  privacyCopy: { fontSize: 12.5, color: '#4a5a6b', marginTop: 3, lineHeight: 18, fontFamily: fonts.sans },

  prefRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 2 },
  prefRowBorder: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 2, borderBottomWidth: 1, borderBottomColor: colors.rowDivider },
  prefLabel: { fontSize: 14.5, fontFamily: fonts.sans, color: colors.darkText },
  prefValue: { fontSize: 13, color: colors.gray, fontFamily: fonts.sans },
  prefVersion: { fontSize: 12.5, color: '#b0b5bc', fontFamily: fonts.mono },

  momoRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  momoBadge: { backgroundColor: colors.yellow, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  momoText: { fontSize: 11, fontFamily: fonts.sansBold, color: '#1a1a1a' },

  resetBtn: {
    marginTop: 22,
    height: 50,
    borderWidth: 1.5,
    borderColor: '#e2e5e9',
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { fontSize: 14.5, fontFamily: fonts.sansSemiBold, color: colors.mediumGray },
});
