import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../lib/store';
import { readMomoSms } from '../lib/smsReader';
import { colors, fonts, radius, shadows } from '../lib/theme';

export default function ScanInputScreen() {
  const router = useRouter();
  const setRawSmsText = useStore((s) => s.setRawSmsText);

  const [smsText, setSmsText] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const [reading, setReading] = useState(false);

  // Primary action: read SMS natively on Android
  const handleReadFromPhone = async () => {
    setReading(true);
    const result = await readMomoSms();
    setReading(false);

    switch (result.status) {
      case 'granted':
        setRawSmsText(result.text);
        router.push('/scanning');
        break;

      case 'denied':
        Alert.alert(
          'Permission needed',
          "MoMo Insights needs access to your messages to build your report. You can also paste your messages manually instead.",
          [
            { text: 'Paste manually', onPress: () => setShowPaste(true) },
            { text: 'Try again', onPress: handleReadFromPhone },
          ],
        );
        break;

      case 'unavailable':
        // iOS or unsupported — show paste UI
        setShowPaste(true);
        break;

      case 'error':
        Alert.alert('Something went wrong', result.message, [
          { text: 'Paste manually', onPress: () => setShowPaste(true) },
          { text: 'OK' },
        ]);
        break;
    }
  };

  // Paste flow: user typed/pasted SMS text manually
  const handlePasteScan = () => {
    setRawSmsText(smsText.trim() || null);
    router.push('/scanning');
  };

  // Skip — use sample data
  const handleSkip = () => {
    setRawSmsText(null);
    router.push('/scanning');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.badge}>
            <Text style={styles.badgeText}>M</Text>
          </View>

          {/* Android — show native read button first */}
          {Platform.OS === 'android' && !showPaste ? (
            <>
              <Text style={styles.headline}>Read your MoMo messages</Text>
              <Text style={styles.sub}>
                Tap below to let MoMo Insights read your MTN Mobile Money messages. Nothing leaves
                your phone.
              </Text>

              <TouchableOpacity
                style={styles.cta}
                onPress={handleReadFromPhone}
                activeOpacity={0.85}
                disabled={reading}
              >
                {reading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.ctaText}>Read my May messages</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setShowPaste(true)} style={styles.secondaryLink}>
                <Text style={styles.secondaryText}>Paste messages instead</Text>
              </TouchableOpacity>
            </>
          ) : (
            /* Paste fallback — shown on iOS, or when user chooses paste on Android */
            <>
              <Text style={styles.headline}>Paste your MoMo messages</Text>
              <Text style={styles.sub}>
                Copy your MTN Mobile Money SMS messages and paste them below. Nothing leaves your
                device.
              </Text>
              {Platform.OS === 'ios' && (
                <View style={styles.iosBanner}>
                  <Text style={styles.iosBannerText}>
                    iPhone doesn't allow apps to read SMS directly — paste your messages here instead.
                  </Text>
                </View>
              )}

              <TextInput
                style={styles.input}
                multiline
                placeholder="Paste your MoMo SMS messages here…"
                placeholderTextColor={colors.lightGray}
                value={smsText}
                onChangeText={setSmsText}
                textAlignVertical="top"
              />

              <TouchableOpacity
                style={[styles.cta, !smsText.trim() && styles.ctaDisabled]}
                onPress={handlePasteScan}
                activeOpacity={0.85}
              >
                <Text style={styles.ctaText}>Scan my May messages</Text>
              </TouchableOpacity>

              {Platform.OS === 'android' && (
                <TouchableOpacity onPress={() => setShowPaste(false)} style={styles.secondaryLink}>
                  <Text style={styles.secondaryText}>← Use phone messages instead</Text>
                </TouchableOpacity>
              )}
            </>
          )}

          <TouchableOpacity onPress={handleSkip} style={styles.skipLink}>
            <Text style={styles.skipText}>Skip — use sample data</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  flex: { flex: 1 },
  content: { paddingHorizontal: 28, paddingVertical: 32, flexGrow: 1 },
  badge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  badgeText: { fontSize: 22, fontFamily: fonts.sansBold, color: colors.white },
  headline: {
    fontSize: 27,
    fontFamily: fonts.sansBold,
    letterSpacing: -0.6,
    color: colors.darkText,
    marginBottom: 10,
  },
  sub: {
    fontSize: 15,
    fontFamily: fonts.sans,
    color: colors.gray,
    lineHeight: 22,
    marginBottom: 28,
  },
  iosBanner: {
    backgroundColor: colors.lightNavy,
    borderRadius: radius.md,
    padding: 13,
    marginBottom: 18,
  },
  iosBannerText: { fontSize: 13, color: '#2e4258', lineHeight: 18, fontFamily: fonts.sans },
  input: {
    height: 200,
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    borderRadius: radius.md,
    padding: 14,
    fontSize: 13,
    fontFamily: fonts.mono,
    color: colors.darkText,
    backgroundColor: colors.white,
    marginBottom: 20,
  },
  cta: {
    height: 56,
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  ctaDisabled: { opacity: 0.5 },
  ctaText: { fontSize: 16.5, fontFamily: fonts.sansSemiBold, color: colors.white },
  secondaryLink: { marginTop: 18, alignItems: 'center' },
  secondaryText: { fontSize: 14, fontFamily: fonts.sansMedium, color: colors.navy },
  skipLink: { marginTop: 20, alignItems: 'center' },
  skipText: { fontSize: 13, fontFamily: fonts.sans, color: colors.lightGray },
});
