/**
 * API seam — swap the implementation here when the Node/Express SMS-parsing
 * backend is ready. The rest of the app imports from this file only.
 */

import { MAY_REPORT, type MonthReport } from './sampleData';

export type ParsedReport = MonthReport;

/**
 * Takes raw SMS text and returns a structured report.
 * Currently returns static sample data; will call the Express backend later.
 */
export async function parseSmsText(_rawSms: string): Promise<ParsedReport> {
  // TODO: replace with real fetch once the backend is running:
  // const res = await fetch('http://localhost:3001/parse', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ sms: _rawSms }),
  // });
  // return res.json();

  await new Promise((r) => setTimeout(r, 300)); // simulate async
  return MAY_REPORT;
}
