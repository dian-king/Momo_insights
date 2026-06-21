import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Animated,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../lib/store';
import { TAGGING_MERCHANTS } from '../lib/sampleData';
import { Avatar } from '../components/Avatar';
import { Shop, Family, Friend, Edit, Checkmark } from '../components/Icons';
import { colors, fonts, radius, shadows } from '../lib/theme';

const CATEGORIES = [
  { label: 'Local shop', Icon: Shop },
  { label: 'Family', Icon: Family },
  { label: 'Friend', Icon: Friend },
  { label: 'Something else', Icon: Edit },
];

export default function TaggingScreen() {
  const router = useRouter();
  const {
    chatStep,
    chatAnswers,
    chatSomethingElse,
    chatInput,
    tagMerchant,
    setChatInput,
    confirmCustomInput,
    saveMerchantTag,
  } = useStore();

  const cardAnim = useRef(new Animated.Value(0)).current;
  const cardScale = useRef(new Animated.Value(0.93)).current;

  const isDone = chatStep >= TAGGING_MERCHANTS.length;
  const current = TAGGING_MERCHANTS[Math.min(chatStep, TAGGING_MERCHANTS.length - 1)];
  const progressPct = isDone ? 100 : Math.round((chatStep / TAGGING_MERCHANTS.length) * 100);
  const progressLabel = isDone ? 'All tagged!' : `${chatStep + 1} of ${TAGGING_MERCHANTS.length}`;

  useEffect(() => {
    cardAnim.setValue(0);
    cardScale.setValue(0.93);
    Animated.parallel([
      Animated.timing(cardAnim, { toValue: 1, duration: 380, useNativeDriver: true }),
      Animated.spring(cardScale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 180,
        friction: 10,
      }),
    ]).start();
  }, [chatStep]);

  const handleTag = (label: string) => {
    if (label !== 'Something else') {
      saveMerchantTag(current.name, label);
    }
    tagMerchant(chatStep, label);
  };

  const handleConfirm = () => {
    if (chatInput.trim()) {
      saveMerchantTag(current.name, chatInput.trim());
    }
    confirmCustomInput();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Progress header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.headerLabel}>Tag your merchants</Text>
            <Text style={styles.headerCounter}>{progressLabel}</Text>
          </View>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
        </View>

        {/* Body */}
        {!isDone ? (
          <ScrollView
            contentContainerStyle={styles.body}
            keyboardShouldPersistTaps="handled"
            scrollEnabled={false}
          >
            {/* Merchant card */}
            <Animated.View
              style={[
                styles.merchantCard,
                { opacity: cardAnim, transform: [{ scale: cardScale }] },
              ]}
            >
              <Avatar initial={current.initial} size={82} fontSize={36} />
              <Text style={styles.merchantName}>{current.name}</Text>
              <Text style={styles.merchantStats}>{current.stats}</Text>
            </Animated.View>

            {/* Category grid or input */}
            {!chatSomethingElse ? (
              <View style={styles.grid}>
                {CATEGORIES.map(({ label, Icon }) => (
                  <TouchableOpacity
                    key={label}
                    style={styles.catBtn}
                    onPress={() => handleTag(label)}
                    activeOpacity={0.7}
                  >
                    <Icon size={22} color={colors.navy} />
                    <Text style={styles.catLabel}>{label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <Animated.View style={styles.inputBlock}>
                <Text style={styles.inputPrompt}>What is {current.name} to you?</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. My landlord, work colleague…"
                  placeholderTextColor={colors.lightGray}
                  value={chatInput}
                  onChangeText={setChatInput}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={handleConfirm}
                />
                <TouchableOpacity
                  style={[styles.saveBtn, !chatInput.trim() && styles.saveBtnDisabled]}
                  onPress={handleConfirm}
                  activeOpacity={0.85}
                >
                  <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </ScrollView>
        ) : (
          /* Done state */
          <View style={styles.doneContainer}>
            <View style={styles.doneCheck}>
              <Checkmark size={36} color={colors.white} strokeWidth={2.4} />
            </View>
            <View style={styles.doneText}>
              <Text style={styles.doneHeadline}>All tagged!</Text>
              <Text style={styles.doneSub}>
                {"We've got what we need.\nYour May report is almost ready."}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.reportCta}
              onPress={() => router.push('/paywall')}
              activeOpacity={0.85}
            >
              <Text style={styles.reportCtaText}>See my May report</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            We'll remember this for next month, so you won't have to do this again.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { flex: 1 },

  header: { paddingHorizontal: 24, paddingTop: 10, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: colors.lightBorder },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLabel: { fontSize: 13.5, fontFamily: fonts.sansSemiBold, color: colors.mediumGray },
  headerCounter: { fontSize: 13, fontFamily: fonts.mono, color: colors.lightGray },
  progressTrack: { height: 5, backgroundColor: '#eef0f2', borderRadius: 3, marginTop: 10, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.navy, borderRadius: 3 },

  body: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 20, gap: 20 },

  merchantCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: '#eaecf0',
    borderRadius: radius.xxxl,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
    ...shadows.medium,
  },
  merchantName: {
    fontSize: 27,
    fontFamily: fonts.sansBold,
    letterSpacing: -0.5,
    color: colors.navy,
    marginTop: 16,
    lineHeight: 30,
  },
  merchantStats: {
    fontSize: 13.5,
    fontFamily: fonts.mono,
    color: colors.lightGray,
    marginTop: 8,
  },

  grid: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
  catBtn: {
    width: '48%',
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    borderRadius: radius.xl,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 9,
    backgroundColor: colors.white,
  },
  catLabel: { fontSize: 13.5, fontFamily: fonts.sansSemiBold, color: colors.darkText },

  inputBlock: { width: '100%', gap: 12 },
  inputPrompt: { fontSize: 15, fontFamily: fonts.sansMedium, color: colors.mediumGray, textAlign: 'center' },
  textInput: {
    height: 52,
    borderWidth: 1.5,
    borderColor: '#d7dbe0',
    borderRadius: radius.md,
    paddingHorizontal: 16,
    fontSize: 15,
    fontFamily: fonts.mono,
    color: colors.darkText,
    backgroundColor: colors.white,
  },
  saveBtn: {
    height: 52,
    backgroundColor: colors.navy,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0c3050',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 8,
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { fontSize: 15.5, fontFamily: fonts.sansSemiBold, color: colors.white },

  doneContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, gap: 20 },
  doneCheck: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: { alignItems: 'center' },
  doneHeadline: { fontSize: 27, fontFamily: fonts.sansBold, letterSpacing: -0.5 },
  doneSub: { fontSize: 15, color: colors.gray, marginTop: 10, lineHeight: 23, textAlign: 'center', fontFamily: fonts.sans },
  reportCta: {
    width: '100%',
    height: 56,
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    ...shadows.medium,
  },
  reportCtaText: { fontSize: 16, fontFamily: fonts.sansSemiBold, color: colors.white },

  footer: { paddingHorizontal: 22, paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.lightBorder },
  footerText: { fontSize: 12, color: colors.lightGray, textAlign: 'center', lineHeight: 17, fontFamily: fonts.sans },
});
