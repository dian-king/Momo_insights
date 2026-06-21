import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../lib/store';
import { colors, fonts, radius, shadows } from '../lib/theme';
import { ChevronRight } from '../components/Icons';

const { width } = Dimensions.get('window');

const LANGS = [
  { code: 'en' as const, label: 'English', sub: 'Continue in English' },
  { code: 'rw' as const, label: 'Kinyarwanda', sub: 'Komeza mu Kinyarwanda' },
  { code: 'fr' as const, label: 'Français', sub: 'Continuer en français' },
];

const SLIDES = [
  {
    step: 1,
    headline: 'Your month,\nfinally clear.',
    body: 'MoMo Insights turns the MTN Mobile Money messages already in your inbox into a simple picture of where your money actually went.',
    cta: 'Continue',
  },
  {
    step: 2,
    headline: 'Private\nby design.',
    body: 'Your messages stay on your phone. We never see your name, your contacts, or your bank details — only the patterns in your spending.',
    cta: 'Continue',
  },
  {
    step: 3,
    headline: "Let's read\nyour May.",
    body: "We'll scan the MoMo messages in your inbox. It takes a few seconds, and nothing is uploaded anywhere.",
    cta: 'Scan my May messages',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { onbStep, setLang, nextOnbStep } = useStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(12);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]).start();
  }, [onbStep]);

  const goToScan = () => router.push('/scan-input');

  const handleNext = () => {
    if (onbStep === 3) {
      goToScan();
    } else {
      nextOnbStep();
    }
  };

  const slide = SLIDES.find((s) => s.step === onbStep);
  const dotColor = (n: number) => (onbStep === n ? colors.navy : '#d2d6dc');

  return (
    <SafeAreaView style={styles.safe}>
      <Animated.View
        style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        {/* STEP 0: LANGUAGE SELECTION */}
        {onbStep === 0 && (
          <View style={styles.langOuter}>
            <View>
              <View style={styles.logoBadge}>
                <Text style={styles.logoText}>M</Text>
              </View>
              <Text style={styles.welcomeHeadline}>{'Welcome to\nMoMo Insights'}</Text>
              <Text style={styles.welcomeSub}>Choose your language to get started.</Text>
            </View>
            <View style={styles.langList}>
              {LANGS.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={styles.langTile}
                  onPress={() => setLang(lang.code)}
                  activeOpacity={0.7}
                >
                  <View>
                    <Text style={styles.langLabel}>{lang.label}</Text>
                    <Text style={styles.langSub}>{lang.sub}</Text>
                  </View>
                  <ChevronRight />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* STEPS 1–3: SLIDES */}
        {onbStep >= 1 && (
          <View style={styles.slideOuter}>
            {/* Skip button (steps 1–2 only) */}
            <View style={styles.skipRow}>
              {onbStep < 3 && (
                <TouchableOpacity onPress={goToScan} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Hero visual */}
            <View style={styles.heroArea}>
              {onbStep === 1 && <SlideHero1 />}
              {onbStep === 2 && <SlideHero2 />}
              {onbStep === 3 && <SlideHero3 />}
            </View>

            {/* Copy */}
            {slide && (
              <View style={styles.copyArea}>
                <Text style={styles.slideHeadline}>{slide.headline}</Text>
                <Text style={styles.slideBody}>{slide.body}</Text>
              </View>
            )}

            {/* Dots + CTA */}
            <View style={styles.bottom}>
              <View style={styles.dots}>
                <View style={[styles.dot, { backgroundColor: dotColor(1) }]} />
                <View style={[styles.dot, { backgroundColor: dotColor(2) }]} />
                <View style={[styles.dot, { backgroundColor: dotColor(3) }]} />
              </View>
              <TouchableOpacity style={styles.cta} onPress={handleNext} activeOpacity={0.85}>
                <Text style={styles.ctaText}>{slide?.cta ?? 'Continue'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

function SlideHero1() {
  return (
    <View style={{ width: 230, height: 160, position: 'relative' }}>
      {/* Back card */}
      <View
        style={{
          position: 'absolute',
          top: 18,
          left: 30,
          width: 170,
          height: 108,
          backgroundColor: '#f4f6f8',
          borderWidth: 1,
          borderColor: colors.borderGray,
          borderRadius: 16,
          transform: [{ rotate: '-6deg' }],
        }}
      />
      {/* Front card */}
      <View
        style={{
          position: 'absolute',
          top: 8,
          left: 10,
          width: 200,
          height: 120,
          backgroundColor: colors.white,
          borderWidth: 1,
          borderColor: colors.borderGray,
          borderRadius: 18,
          padding: 18,
          ...shadows.card,
        }}
      >
        <Text style={{ fontSize: 10, letterSpacing: 1, color: colors.lightGray, fontFamily: fonts.monoSemiBold }}>
          MAY · NET
        </Text>
        <Text style={{ fontSize: 32, fontFamily: fonts.monoSemiBold, color: colors.red, marginTop: 8, letterSpacing: -1 }}>
          −20,350
        </Text>
        <Text style={{ fontSize: 12, color: colors.lightGray, marginTop: 1, fontFamily: fonts.mono }}>RWF</Text>
      </View>
    </View>
  );
}

function SlideHero2() {
  return (
    <View style={{ alignItems: 'center', gap: 18 }}>
      <View style={{ width: 88, height: 88, borderRadius: 26, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 36, color: colors.white }}>🔒</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 7 }}>
        {['No name', 'No contacts', 'No bank'].map((chip) => (
          <View key={chip} style={{ backgroundColor: '#f1f3f5', paddingHorizontal: 11, paddingVertical: 6, borderRadius: 20 }}>
            <Text style={{ fontSize: 11.5, color: colors.mediumGray, fontFamily: fonts.sansMedium }}>{chip}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function SlideHero3() {
  const msgs = [
    { text: '*165*... You have sent 5,000 RWF to Patricie. Fee 0.', dark: false },
    { text: '*165*... Payment of 9,200 RWF to SHOP completed.', dark: false },
    { text: '*165*... 20,000 RWF received from MOKASH.', dark: true },
  ];
  return (
    <View style={{ width: 230, gap: 9 }}>
      {msgs.map((m, i) => (
        <View
          key={i}
          style={{
            backgroundColor: m.dark ? colors.navy : '#f4f6f8',
            borderRadius: 12,
            padding: 11,
          }}
        >
          <Text style={{ fontSize: 11, fontFamily: fonts.mono, color: m.dark ? '#cfe0ee' : colors.mediumGray, lineHeight: 16 }}>
            {m.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { flex: 1 },

  // Lang
  langOuter: { flex: 1, justifyContent: 'center', paddingHorizontal: 28, gap: 30 },
  logoBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  logoText: { fontSize: 22, fontFamily: fonts.sansBold, color: colors.white },
  welcomeHeadline: { fontSize: 30, fontFamily: fonts.sansBold, letterSpacing: -0.7, lineHeight: 34, color: colors.darkText },
  welcomeSub: { fontSize: 15, color: colors.gray, marginTop: 12, lineHeight: 22.5, fontFamily: fonts.sans },
  langList: { gap: 11 },
  langTile: {
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    borderRadius: radius.xl,
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  langLabel: { fontSize: 17, fontFamily: fonts.sansSemiBold, color: colors.darkText },
  langSub: { fontSize: 13, color: colors.lightGray, marginTop: 3, fontFamily: fonts.sans },

  // Slides
  slideOuter: { flex: 1, paddingHorizontal: 28, paddingBottom: 28 },
  skipRow: { height: 36, justifyContent: 'center', alignItems: 'flex-end' },
  skipText: { fontSize: 14, fontFamily: fonts.sansMedium, color: colors.lightGray },
  heroArea: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 200 },
  copyArea: { marginBottom: 28 },
  slideHeadline: { fontSize: 30, fontFamily: fonts.sansBold, letterSpacing: -1, lineHeight: 34, color: colors.darkText },
  slideBody: { fontSize: 15.5, color: colors.gray, marginTop: 14, lineHeight: 23, fontFamily: fonts.sans },
  bottom: { gap: 18 },
  dots: { flexDirection: 'row', gap: 7, justifyContent: 'center' },
  dot: { width: 7, height: 7, borderRadius: 4 },
  cta: {
    height: 56,
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  ctaText: { fontSize: 16.5, fontFamily: fonts.sansSemiBold, color: colors.white },
});
