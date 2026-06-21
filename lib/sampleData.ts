export type Category = {
  name: string;
  amount: number;
  pct: number;
  color: string;
  /** Donut segment: start and end in degrees */
  startDeg: number;
  endDeg: number;
};

export type Recipient = {
  name: string;
  initial: string;
  payments: number;
  amount: number;
  category: string;
};

export type WeekData = {
  label: string;
  amount: number;
  barHeight: number;
  isPeak: boolean;
};

export type MonthReport = {
  month: string;
  year: number;
  moneyIn: number;
  moneyOut: number;
  net: number;
  fees: number;
  categories: Category[];
  recipients: Recipient[];
  weeks: WeekData[];
  totalTransactions: number;
  bigOneText: string;
};

export type HistoryEntry = {
  month: string;
  year: number;
  moneyIn: number;
  moneyOut: number;
  net: number;
  isCurrent: boolean;
};

export const MAY_REPORT: MonthReport = {
  month: 'May',
  year: 2026,
  moneyIn: 162100,
  moneyOut: 182450,
  net: -20350,
  fees: 1270,
  totalTransactions: 75,
  bigOneText:
    'Without your 2 Mokash loan repayments (38,150 RWF), your month would have closed +17,800 RWF positive.',
  categories: [
    { name: 'Shopping & retail', amount: 53700, pct: 29.4, color: '#0c3050', startDeg: 0, endDeg: 105.9 },
    { name: 'Local shop', amount: 48200, pct: 26.4, color: '#356a92', startDeg: 105.9, endDeg: 201 },
    { name: 'Loan repayment', amount: 38150, pct: 20.9, color: '#5a8fb4', startDeg: 201, endDeg: 276.3 },
    { name: 'Transfers', amount: 37800, pct: 20.7, color: '#88b3d0', startDeg: 276.3, endDeg: 350.9 },
    { name: 'Airtime & data', amount: 2100, pct: 1.2, color: '#b9d2e3', startDeg: 350.9, endDeg: 355 },
    { name: 'Electricity', amount: 2000, pct: 1.1, color: '#d8e4ee', startDeg: 355, endDeg: 358.9 },
    { name: 'Fuel', amount: 500, pct: 0.3, color: '#eef3f7', startDeg: 358.9, endDeg: 360 },
  ],
  recipients: [
    { name: 'Mokash', initial: 'M', payments: 2, amount: 38150, category: 'Loan repayment' },
    { name: 'Patricie', initial: 'P', payments: 10, amount: 20600, category: 'Local shop' },
    { name: 'Esperance', initial: 'E', payments: 8, amount: 14600, category: 'Family' },
    { name: 'Aline', initial: 'A', payments: 6, amount: 11200, category: 'Local shop' },
    { name: 'JMV', initial: 'J', payments: 5, amount: 9400, category: 'Friend' },
    { name: 'Eric', initial: 'E', payments: 4, amount: 7800, category: 'Friend' },
  ],
  weeks: [
    { label: 'Wk 1', amount: 31200, barHeight: 75, isPeak: false },
    { label: 'Wk 2', amount: 38900, barHeight: 94, isPeak: false },
    { label: 'Wk 3', amount: 28900, barHeight: 70, isPeak: false },
    { label: 'Wk 4', amount: 62300, barHeight: 150, isPeak: true },
    { label: 'Wk 5', amount: 21200, barHeight: 51, isPeak: false },
  ],
};

export const HISTORY: HistoryEntry[] = [
  { month: 'May', year: 2026, moneyIn: 162100, moneyOut: 182450, net: -20350, isCurrent: true },
  { month: 'April', year: 2026, moneyIn: 174500, moneyOut: 166100, net: 8400, isCurrent: false },
  { month: 'March', year: 2026, moneyIn: 151300, moneyOut: 154400, net: -3100, isCurrent: false },
];

export const MERCHANTS = [
  { name: 'Patricie', initial: 'P', category: 'Local shop' },
  { name: 'Esperance', initial: 'E', category: 'Family' },
  { name: 'JMV', initial: 'J', category: 'Friend' },
  { name: 'Mokash', initial: 'M', category: 'Loan repayment' },
  { name: 'Aline', initial: 'A', category: 'Local shop' },
  { name: 'Eric', initial: 'E', category: 'Friend' },
];

/** Merchants shown in the tagging card game */
export const TAGGING_MERCHANTS = [
  { name: 'Patricie', initial: 'P', stats: '10 payments · 20,600 RWF this month' },
  { name: 'Esperance', initial: 'E', stats: '8 payments · 14,600 RWF this month' },
  { name: 'JMV', initial: 'J', stats: '5 payments · 9,400 RWF this month' },
];

export function formatRwf(amount: number): string {
  return amount.toLocaleString('en-US');
}
