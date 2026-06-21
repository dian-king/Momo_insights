/**
 * smsReader.ts
 *
 * Handles all native SMS reading logic. Only works on Android.
 * On iOS this is impossible (Apple sandbox) — callers receive null
 * and should fall back to the manual paste UI.
 */

import { Platform, PermissionsAndroid } from 'react-native';

// react-native-get-sms-android is Android-only; guard the import
let SmsAndroid: any = null;
if (Platform.OS === 'android') {
  SmsAndroid = require('react-native-get-sms-android').default;
}

export type SmsReadResult =
  | { status: 'granted'; text: string; count: number }
  | { status: 'denied' }
  | { status: 'unavailable' }   // iOS or unsupported platform
  | { status: 'error'; message: string };

/** MTN MoMo sender names/addresses to filter by */
const MOMO_SENDERS = ['MTN', 'MoMo', 'MOMO', 'MTNMoMo', 'MobileMoney'];

/**
 * Request READ_SMS permission and read all MTN MoMo messages from the inbox.
 * Returns combined message bodies as a single string, or a status object on failure.
 */
export async function readMomoSms(): Promise<SmsReadResult> {
  if (Platform.OS !== 'android' || !SmsAndroid) {
    return { status: 'unavailable' };
  }

  // Request permission
  let granted = false;
  try {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_SMS,
      {
        title: 'Read MoMo messages',
        message:
          'MoMo Insights needs to read your MTN Mobile Money messages to build your spending report. Nothing is uploaded — everything stays on your phone.',
        buttonPositive: 'Allow',
        buttonNegative: 'Not now',
      },
    );
    granted = result === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return { status: 'error', message: 'Permission request failed' };
  }

  if (!granted) {
    return { status: 'denied' };
  }

  // Read SMS inbox
  return new Promise((resolve) => {
    const filter = {
      box: 'inbox',
      // Read up to 500 messages — more than enough for a month
      maxCount: 500,
    };

    SmsAndroid.list(
      JSON.stringify(filter),
      (error: string) => {
        resolve({ status: 'error', message: error });
      },
      (_count: number, smsList: string) => {
        try {
          const messages: Array<{ address: string; body: string; date: number }> =
            JSON.parse(smsList);

          // Filter to MTN MoMo messages only
          const momoMessages = messages.filter((msg) => {
            const addr = (msg.address ?? '').toUpperCase();
            return MOMO_SENDERS.some((s) => addr.includes(s.toUpperCase()));
          });

          if (momoMessages.length === 0) {
            // Fall back to all messages if no MoMo filter matches
            // (sender address format varies by carrier/region)
            const allBodies = messages.map((m) => m.body).join('\n---\n');
            resolve({ status: 'granted', text: allBodies, count: messages.length });
            return;
          }

          // Sort oldest-first so parsing is chronological
          momoMessages.sort((a, b) => a.date - b.date);
          const combinedText = momoMessages.map((m) => m.body).join('\n---\n');
          resolve({ status: 'granted', text: combinedText, count: momoMessages.length });
        } catch (e) {
          resolve({ status: 'error', message: 'Failed to parse SMS list' });
        }
      },
    );
  });
}
