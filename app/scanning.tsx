import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../lib/store';
import { parseSmsText } from '../lib/api';
import { ProgressRing } from '../components/ProgressRing';
import { Checkmark } from '../components/Icons';
import { colors, fonts } from '../lib/theme';

const FALLBACK_TOTAL = 75;

function buildSteps(total: number) {
  return [
    { label: 'Read your inbox', threshold: 18 },
    { label: `Found ${total} transactions`, threshold: 44 },
    { label: 'Sorted into categories', threshold: 70 },
    { label: 'Spotted your regulars', threshold: 93 },
  ];
}

function scanStatus(pct: number, total: number): string {
  if (pct < 18) return 'Reading your MoMo messages…';
  if (pct < 44) return `Found ${total} transactions…`;
  if (pct < 70) return 'Sorting into categories…';
  if (pct < 93) return 'Spotting your regular merchants…';
  return 'Almost done…';
}

export default function ScanningScreen() {
  const router = useRouter();
  const { scanProgress, setScanProgress, rawSmsText } = useStore();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const doneRef = useRef(false);
  const [total, setTotal] = useState(FALLBACK_TOTAL);

  useEffect(() => {
    setScanProgress(0);
    doneRef.current = false;

    // If we have real SMS text, parse it in the background while the animation runs
    if (rawSmsText) {
      parseSmsText(rawSmsText).then((report) => {
        setTotal(report.totalTransactions);
      }).catch(() => {
        // parsing failed — stay with fallback total and sample data
      });
    }

    timerRef.current = setInterval(() => {
      useStore.setState((s) => {
        const next = Math.min(100, s.scanProgress + (s.scanProgress > 82 ? 3 : 6));
        if (next >= 100 && !doneRef.current) {
          doneRef.current = true;
          clearInterval(timerRef.current!);
          setTimeout(() => {
            useStore.setState({ chatStep: 0, chatAnswers: [], chatSomethingElse: false, chatInput: '' });
            router.push('/tagging');
          }, 700);
        }
        return { scanProgress: next };
      });
    }, 95);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const pct = Math.round(scanProgress);
  const count = Math.round(total * pct / 100);
  const steps = buildSteps(total);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <ProgressRing progress={pct} count={count} total={total} />

        <View style={styles.statusBlock}>
          <Text style={styles.headline}>Reading your May messages</Text>
          <Text style={styles.statusText}>{scanStatus(pct, total)}</Text>
        </View>

        <View style={styles.checklist}>
          {steps.map((step) => {
            const done = pct >= step.threshold;
            return (
              <View key={step.label} style={styles.checkRow}>
                {done ? (
                  <View style={styles.checkDone}>
                    <Checkmark size={11} color={colors.white} strokeWidth={3.4} />
                  </View>
                ) : (
                  <View style={styles.checkPending} />
                )}
                <Text style={[styles.checkLabel, { color: done ? colors.darkText : '#b0b5bc' }]}>
                  {step.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 32,
  },
  statusBlock: { alignItems: 'center' },
  headline: { fontSize: 20, fontFamily: fonts.sansSemiBold, letterSpacing: -0.3, color: colors.darkText },
  statusText: {
    fontSize: 14.5,
    color: colors.gray,
    marginTop: 5,
    fontFamily: fonts.sans,
    minHeight: 21,
  },
  checklist: { width: 230, gap: 13, marginTop: 4 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  checkDone: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkPending: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e2e5e9',
  },
  checkLabel: { fontSize: 14, fontFamily: fonts.mono },
});
