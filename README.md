# Handoff: MoMo Insights — Personal Finance Analytics App

## Overview

**MoMo Insights** is a personal finance analytics app for MTN Mobile Money users in Rwanda. It scans the user's MoMo SMS transaction history and turns it into a monthly spending report with merchant tagging, category breakdowns, and spending insights.

This handoff includes a high-fidelity, fully interactive prototype showing the complete user flow: onboarding (language selection + value prop) → SMS scanning → conversational merchant tagging (card-based, gamified) → paywall unlock → main report with donut chart, insight cards, and drill-down screens (recipients, weekly spending) → persistent navigation (home, history, categories, settings).

---

## About the Design Files

The files in this bundle are **high-fidelity design prototypes created in HTML/React** — they show the intended look, feel, behavior, and interactions at pixel-perfect detail. They are **NOT production code to copy directly**.

Your task: **Recreate these designs in your target codebase** (React, React Native, Flutter, SwiftUI, etc.) using your app's established patterns, libraries, and design system. The prototypes serve as a visual and behavioral reference; implement them using your tech stack's best practices and architecture.

---

## Fidelity

**High-fidelity (hifi)**: These are pixel-perfect mockups with final colors, typography, spacing, and all interactive states defined. Recreate them exactly using your codebase's existing libraries and patterns.

---

## Screens / Views

### 1. **Language Selection** (Onboarding Step 0)

**Purpose**: User selects their language at app launch.

**Layout**: 
- Full screen, centered vertical flex column
- Hero section with app logo (52×52px navy rounded square, white "M" inside)
- Headline: "Welcome to MoMo Insights" (30px, 700 weight, navy)
- Subheadline: "Choose your language to get started" (15px, color #80868f)
- Three full-width language tiles stacked below (height ~84px each, gap 11px)
  - Each tile: left-aligned text + right chevron
  - Title (17px, 600 weight), subtitle (13px, color #9aa0a8)
  - Border: 1.5px #e7eaee, radius 18px
  - Padding: 18px 20px

**Components**:
- Logo badge: navy bg (#0c3050), white text
- Language tiles (3): border + flex layout, clickable
- Tiles: English (Kinyarwanda sub), Kinyarwanda (Komeza mu Kinyarwanda), Français (Continuer en français)

**Interactions**: Tapping a language tile stores selection and advances to Onboarding Slide 1.

---

### 2. **Onboarding Slides** (Steps 1–3)

**Purpose**: Three-slide carousel explaining the app's value prop and privacy model.

**Layout**: 
- Full screen, centered vertical flex
- Slide indicator dots (3, at bottom)
- Hero visual (200px height, centered)
- Headline + body copy (centered, max 560px)
- CTA button at bottom

**Slide 1: "Your month, finally clear"**
- Visual: Stacked phone mockups (semi-transparent background, white foreground with navy net amount −20,350 RWF in mono numerals)
- Copy: "MoMo Insights turns the MTN Mobile Money messages already in your inbox into a simple picture of where your money actually went."
- CTA: "Continue"

**Slide 2: "Private by design"**
- Visual: Navy rounded square with lock icon (white)
- Chips below: "No name", "No contacts", "No bank" (gray bg #f1f3f5)
- Copy: "Your messages stay on your phone. We never see your name, your contacts, or your bank details — only the patterns in your spending."
- CTA: "Continue"

**Slide 3: "Let's read your May"**
- Visual: Three stacked SMS snippets (dark blue background, light text, mono font)
- Copy: "We'll scan the MoMo messages in your inbox. It takes a few seconds, and nothing is uploaded anywhere."
- CTA: "Scan my May messages"

**Dots**: Inactive #d2d6dc, active #0c3050, animate on slide change.

**Skip button** (top right, steps 1–2 only): "Skip" text, color #9aa0a8, no button styling.

---

### 3. **Scanning / Loading Screen**

**Purpose**: Animated progress indicator while the app reads SMS.

**Layout**: 
- Full screen, centered vertical flex
- Circular progress ring (176px outer, animated conic-gradient from navy, 100% of 360°)
- Inner white circle (142px) with centered percentage + count
- Status headline below ("Reading your May messages")
- Status message (animates, e.g. "Found 75 transactions…")
- Checklist of steps (4 items, mono font 14px)

**Progress ring**:
- Background: #e9ecef
- Foreground: #0c3050
- Rotates 0–360° based on scanProgress (0–100%)
- Center shows percentage + count (e.g. "64% · 48 of 75")

**Checklist**:
- Step 1: "Read your inbox" ✓ (completed items show navy checkmark + text, pending show empty circle)
- Step 2: "Found 75 transactions"
- Step 3: "Sorted into categories"
- Step 4: "Spotted your regulars"
- Completed steps: text color #14171c
- Pending steps: text color #b0b5bc

**Animation**: Progress increments every 95ms, scanStatus updates at thresholds (18%, 44%, 70%, 93%).

---

### 4. **Merchant Tagging / Card Game**

**Purpose**: User categorizes recurring merchants into Local shop / Family / Friend / Other (custom text).

**Layout**: 
- Full screen, flex column
- Header with progress bar (height 5px, width animates 0–100%)
- Active merchant card (center, pops in with scale+fade animation)
- Category grid below (2×2, 4 icon+label buttons)
- Footer with reassurance text

**Merchant Card**:
- Width 100%, max-width fit (about 340px on phone)
- Border: 1.5px #eaecf0, radius 26px
- Background: white
- Padding: 28px 24px 24px
- Avatar: 82×82px navy rounded circle with 36px initials (white)
- Name: 27px, 700 weight, navy (#0c3050)
- Stats: 13.5px mono, color #9aa0a8 (e.g. "10 payments · 20,600 RWF this month")
- Animation: `@keyframes cardIn { from: scale(0.93) translateY(10px), opacity 0; to: scale(1) translateY(0), opacity 1 } — 0.38s cubic-bezier(.22,.86,.38,1)`

**Category Grid** (if not in "Something else" mode):
- 2×2 grid, gap 11px
- Each button: border 1.5px #e7eaee, radius 18px, padding 16px 12px
- Icon (22×22px, navy stroke) + label (13.5px, 600 weight, navy)
- Icons: shop (storefront), family (silhouettes), friend (two people), edit (pencil)
- Tap updates merchant's category and advances to next merchant

**"Something else" Input**:
- Appears when user taps the "Something else" button
- Headline: "What is [Name] to you?" (15px, 500 weight, gray)
- Input field: 52px height, border 1.5px #d7dbe0, radius 14px, mono placeholder text
- Save button: navy bg, white text, 52px height, radius 14px, shadow 0 8px 18px -8px rgba(12,48,80,.5)

**Progress Bar** (header):
- Background: #eef0f2, 5px height, radius 3px
- Foreground: #0c3050, animates width 0–100% over 0.5s ease
- Label: "Tag your merchants" (13.5px, 600 weight) + counter (13px mono, gray)

**Completion State**:
- Checkmark icon (navy circle, white SVG checkmark, 80px)
- Headline: "All tagged!" (27px, 700 weight)
- Subheadline: "We've got what we need. Your May report is almost ready." (15px, gray)
- CTA: "See my May report" (navy button, 56px height)

---

### 5. **Paywall / Unlock Screen**

**Purpose**: Preview the report and prompt payment.

**Layout**: 
- Full screen, scrollable
- Blurred preview of report (cards, chart, etc., blur 5px, opacity 0.9)
- Lock icon overlay (navy circle, 58px, white lock SVG, shadow)
- Copy section below
- CTA button with pricing
- Payment method badge (MTN MoMo, yellow bg)

**Blurred Preview**:
- 3 stat cards (in / out / net), donut chart, legend items, all blurred
- Prevents seeing full report before unlock

**Headline**: "Your May report is ready." (24px, 700 weight)
**Subheadline**: "A clear, honest breakdown of where your money went this month." (14.5px, gray)

**Feature List** (3 items with checkmarks):
- Full category breakdown
- Your biggest spending patterns
- See exactly where the month went
- Each: checkmark in nav circle (navy bg #eef2f6) + text (14.5px, navy)

**CTA Button**:
- Height: 58px
- Text: "Unlock for 1,000 RWF" (16.5px, 600 weight, white on navy)
- "1,000" in mono numerals
- Shadow: 0 12px 26px -10px rgba(12,48,80,.6)
- Radius: 16px

**Payment Method Badge** (below button):
- "Pay with" (12.5px, gray) + "MoMo" badge + "MTN Mobile Money" (12.5px, gray)
- Badge: yellow bg (#ffcc00), navy text, 13px 700 weight, padding 6px 11px, radius 9px
- Small navy dot (14×14px) inside badge as visual accent

**Footer Text**: "One-time payment · No subscription · Cancel nothing" (11.5px, color #b7bcc2)

---

### 6. **Main Report / Home Screen**

**Purpose**: Display May spending summary, donut breakdown, and the "big one" insight.

**Layout**: 
- Full screen, scrollable
- Header: "YOUR REPORT" (11.5px mono label) + "May 2026" (27px headline)
- Avatar badge (top right, 40×40px navy circle, user initials)
- 3 stat cards (in / out / net) in flex row
- Fee summary (single row, mono amount)
- "Where it went" section (donut + legend)
- "THE BIG ONE" insight card (gold/tan bg)
- Two drill-down cards: "Who you paid most" and "Spending by week"

**Stat Cards** (3 in row, gap 9px):
- Each: border 1px #ececee, radius 15px, padding 13px 12px
- Label (11.5px, gray, 500 weight)
- Amount (17px mono, 600 weight, navy)
- Unit text (10px, gray)
- Net card has red bg #fdf4f3 with red text (#c43f33) + red border #f3dcd9

**Donut Chart**:
- 130×130px
- Conic gradient: 7-segment navy scale
  - Shopping: #0c3050 (0–106°)
  - Local shop: #356a92 (106–201°)
  - Loan: #5a8fb4 (201–276°)
  - Transfers: #88b3d0 (276–351°)
  - Airtime: #b9d2e3 (351–355°)
  - Electricity: #d8e4ee (355–359°)
  - Fuel: #eef3f7 (359–360°)
- Center white circle (22px inset) showing total out (182,450) + label "RWF OUT"

**Legend** (right of donut):
- 7 items, each with color square + category label + percentage + mono amount
- Flex column, gap 8.5px
- Amounts aligned right, small gray percentages in legend

**"THE BIG ONE" Insight Card**:
- Border: 1px #ece2cf, radius 18px
- Background: #f4efe6 (warm tan)
- Padding: 17px 18px
- Label (11px mono, 600 weight, #a07f3d): "THE BIG ONE"
- Text (15.5px, line-height 1.55, #2c2820): "Without your 2 Mokash loan repayments (38,150 RWF), your month would have closed +17,800 RWF positive."
- Amounts in mono, key number in green (#1f8a5b)

**Drill-down Cards** (2 at bottom):
- "Who you paid most": Avatar badges + text ("Mokash, Patricie & 4 others") + chevron
- "Spending by week": Mini bar chart (5 bars, last one navy/bold) + text + chevron
- Each: border 1px #ececee, radius 16px, padding 14px 16px, flex row with label/visual + description

---

### 7. **Who You Paid Most** (Recipients Detail)

**Purpose**: Ranked list of top recipients with payment counts, totals, and category tags.

**Layout**: 
- Full screen, scrollable
- Header: back button + "Who you paid most" title (17px, 700 weight) + "May 2026 · 6 people" (12.5px, gray)
- List of 6 recipients, each row shows:
  - Avatar (42×42px navy circle, white initials)
  - Name (15px, 600 weight)
  - Payment count + amount + category tag (small pill, gray bg #f1f3f5)
  - Total amount (15px mono, 600 weight, navy)
  - Unit (10px, gray)

**List Items**:
- Mokash: 2 payments, 38,150 RWF, "Loan repayment" tag
- Patricie: 10 payments, 20,600 RWF, "Local shop" tag
- Esperance: 8 payments, 14,600 RWF, "Family" tag
- Aline: 6 payments, 11,200 RWF, "Local shop" tag
- JMV: 5 payments, 9,400 RWF, "Friend" tag
- Eric: 4 payments, 7,800 RWF, "Friend" tag

**Category Tag Styling**: 
- Background: #f1f3f5
- Text: #5b626b, 11px, 500 weight
- Padding: 2px 8px, radius 7px

**Back Button**: Navy bg #f4f6f8, 34×34px circle, chevron icon (18×18px, navy stroke).

---

### 8. **Spending by Week** (Weekly Detail)

**Purpose**: Bar chart showing spending across 5 weeks of May, with week 4 highlighted as the peak.

**Layout**: 
- Full screen, scrollable
- Header: back button + title + "182,450 RWF out across 5 weeks" subtitle
- Bar chart (5 bars, 184px total height)
- Week labels below (Wk 1–5, Wk 4 bold)
- "WEEK 4" insight card (same tan style as "THE BIG ONE")

**Bar Chart**:
- 5 bars in flex row, gap 12px, aligned to baseline
- Heights represent spending:
  - Wk 1: 75px (31.2k)
  - Wk 2: 94px (38.9k)
  - Wk 3: 70px (28.9k)
  - Wk 4: 150px (62.3k) — navy (#0c3050), bold label
  - Wk 5: 51px (21.2k)
- Inactive bars: #cdddea
- Active (Wk 4): navy
- Mono amount labels above each bar

**Week Labels** (below chart):
- Small text (11.5px), gray
- Wk 4 is bold navy

**Insight Card**:
- "Week 4 was your biggest spending week — mostly one 38,500 RWF payment to Mokash."
- Same styling as "THE BIG ONE"

---

### 9. **History** (Past Months)

**Purpose**: List of previous months' reports (May current, April positive, March negative).

**Layout**: 
- Full screen, scrollable
- Title: "PAST MONTHS" + "History" (27px headline)
- 3 report cards (May is current, April/March are archived)
- May card: bordered with navy border (1.5px), label badge (navy text on navy bg #eef2f6)
- Others: standard border (#ececee)

**Report Card Structure**:
- Title row: month name + "CURRENT" badge
- Stats row: "in X · out Y" (mono, gray) + net amount (mono, 600 weight, navy or red)

**Data**:
- May 2026: in 162,100, out 182,450, net −20,350 (red)
- April 2026: in 174,500, out 166,100, net +8,400 (green #1f8a5b)
- March 2026: in 151,300, out 154,400, net −3,100 (red)

---

### 10. **Categories** (Merchant Tags)

**Purpose**: Curated list of merchants and their assigned categories from tagging.

**Layout**: 
- Full screen, scrollable
- Title: "MERCHANT TAGS" + "Categories"
- Info banner: "Tag a merchant once and MoMo Insights remembers. You won't be asked again next month." (13px, blue bg #eef2f6, radius 14px)
- 6 merchant rows, each showing: avatar + name + category tag

**Merchant List**:
- Patricie → Local shop
- Esperance → Family
- JMV → Friend
- Mokash → Loan repayment
- Aline → Local shop
- Eric → Friend

---

### 11. **Settings**

**Purpose**: App preferences, language selection, payment method, about info.

**Layout**: 
- Full screen, scrollable
- Title: "PREFERENCES" + "Settings"
- Privacy banner (navy icon + headline + copy, blue bg)
- Preference rows: Language, Re-scan messages, Payment method, Notifications, About
- "Start the demo over" button (bottom)

**Privacy Banner**:
- Lock icon (19×19px white on navy bg, radius 11px)
- Headline (14.5px, 600 weight, dark navy #1d2c3c)
- Copy (12.5px, color #4a5a6b): "Your messages are read on this device only. Nothing is ever uploaded."

**Preference Rows**:
- Language: shows selected language (e.g. "English", "Kinyarwanda", "Français")
- Re-scan messages: chevron
- Payment method: "MoMo" badge (yellow bg)
- Notifications: chevron
- About: "v1.0" (mono, gray)

**Reset Button**:
- "Start the demo over" (14.5px, 600 weight)
- Border 1.5px #e2e5e9, white bg, gray text
- Radius 14px, padding 15px, height 50px

---

### 12. **Bottom Navigation**

**Purpose**: Persistent 4-tab navigation (Home / History / Categories / Settings).

**Layout**: 
- Flex row, 8px padding top, 16px padding bottom, flex-start alignment
- 4 buttons, each flex 1
- Icon (22×22px) + label (10.5px, 500 weight) below
- Gap: 4px

**Tabs**:
- Home: house icon
- History: clock icon
- Categories: tag/label icon
- Settings: sliders icon

**Active/Inactive Colors**:
- Active tab: #0c3050 (navy)
- Inactive tab: #9aa0a8 (gray)

---

## Interactions & Behavior

### Navigation Flow

1. **Language Selection** → Tapping a language stores selection, advances to Onboarding Slide 1
2. **Onboarding Slides** → Each "Continue" advances to next slide; "Skip" (on slides 1–2) jumps to "Scan my May messages"
3. **Scan my May messages** → Transitions to Scanning screen, progress animates 0–100% over ~10 seconds
4. **Scanning → Chat** → Auto-transition when scan reaches 100% (700ms delay)
5. **Merchant Tagging** → Each category tap (or custom input + save) advances to next merchant
6. **Chat → Paywall** → "See my May report" button
7. **Paywall → Home** → "Unlock for 1,000 RWF" button transitions to main report + nav
8. **Bottom Nav** → Clicking Home/History/Categories/Settings tabs switches between screens
9. **Drill-downs** → Tapping "Who you paid most" or "Spending by week" on home opens detail screen, back button returns

### Animations

- **Merchant card pop-in**: Scale 0.93 → 1, opacity 0 → 1, 0.38s cubic-bezier(.22,.86,.38,1)
- **Fade up on transitions**: Opacity 0 → 1, translateY(12px) → 0, 0.35s ease
- **Progress bar width**: Animates over 0.5s ease
- **Scan ring**: Conic-gradient background updates every 95ms as scanProgress changes
- **Scan checklist**: Step indicators update color (gray → navy) at thresholds
- **Input/button**: Standard focus outline on mobile (blue glow on tap)

### Loading & Progress States

- **Scanning**: Circular progress ring + percentage + count + status text + checklist
- **Chat**: Progress bar (0–100%) + merchant card + category grid
- **Paywall**: Blurred report preview (intentional UX to build suspense)

### Form Inputs

- **Language tiles**: No form, just tappable cards
- **Category buttons**: Icon + label, tap to select
- **Text input** (Something else): Placeholder text "e.g. My landlord, work colleague…", Save button validates non-empty
- **Bottom nav tabs**: Simple state toggle

---

## State Management

### State Variables

```javascript
{
  screen: 'onboarding' | 'scanning' | 'chat' | 'paywall' | 'app',
  onbStep: 0–3 (0=lang, 1–3=slides),
  selectedLang: 'en' | 'rw' | 'fr',
  scanProgress: 0–100,
  chatStep: 0–2 (merchant index),
  chatAnswers: ['Local shop', 'Family', 'Friend'], // user's tags
  chatSomethingElse: boolean, // toggle for custom input mode
  chatInput: string, // custom category text
  unlocked: boolean,
  tab: 'home' | 'history' | 'categories' | 'settings',
  sub: 'recipients' | 'byweek' | null // detail view
}
```

### State Transitions

- **Language select** → `onbStep: 0 → 1, selectedLang: code`
- **Next slide** → `onbStep: increment` (clamped to 3)
- **Skip onboarding** → trigger scan directly
- **Scan button** → `screen: 'scanning', scanProgress: 0`, start interval
- **Scan complete** (100%) → 700ms delay → `screen: 'chat'`
- **Tag merchant** → `chatStep: increment`, if all 3 done → show completion
- **See report** → `screen: 'paywall'`
- **Unlock** → `screen: 'app', tab: 'home', unlocked: true`
- **Tab click** → `tab: name, sub: null`
- **Drill-down click** → `sub: 'recipients' | 'byweek'`
- **Back from detail** → `sub: null`
- **Restart** → reset all state to initial

---

## Design Tokens

### Colors

**Primary Brand**:
- Navy: `#0c3050` (CTAs, icons, active states, hero elements)
- Off-white: `#ffffff` (backgrounds)
- Dark text: `#14171c` (body copy)

**Secondary**:
- Gray: `#80868f` (secondary copy)
- Light gray: `#9aa0a8` (tertiary text, labels)
- Border gray: `#e7eaee` (subtle borders)
- Lighter border: `#ececee` (card borders)

**Accent**:
- Red (negative net): `#c43f33` (negative values, alerts)
- Green (positive): `#1f8a5b` (positive values, insights)
- Yellow (MoMo): `#ffcc00` (payment method badge)

**Background Tints**:
- Light navy: `#eef2f6` (badges, disabled states)
- Light red: `#fdf4f3` (negative net card bg)
- Warm tan: `#f4efe6` (insight card bg)

**Donut Chart Segments** (7 colors):
- `#0c3050`, `#356a92`, `#5a8fb4`, `#88b3d0`, `#b9d2e3`, `#d8e4ee`, `#eef3f7`

### Typography

**Font Family**: Geist (primary), Geist Mono (numerals & amounts), system fallback

**Type Scale**:
- Overline: 11–11.5px, mono, 600 weight, letter-spacing 0.12–0.16em
- Caption: 10–12.5px, 400–500 weight
- Body: 13.5–15.5px, 400–500 weight, line-height 1.5
- Label: 14–15px, 600 weight
- Subtitle: 17–20px, 600–700 weight
- Headline: 24–30px, 700 weight, letter-spacing −0.5 to −1px
- Numerals: 15–40px, mono, 600 weight, letter-spacing −0.3 to −1px

### Spacing

- Padding: 4px, 8px, 11px, 12px, 13px, 14px, 16px, 18px, 20px, 22px, 24px, 28px
- Gap: 3px, 7px, 9px, 11px, 13px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 34px, 48px, 56px
- Border-radius: 2px, 3px, 6px, 7px, 9px, 11px, 14px, 15px, 16px, 18px, 22px, 26px, 42px, 50% (circle)

### Shadows

- Subtle: `0 1px 3px rgba(0,0,0,.08)`
- Card: `0 2px 6px rgba(0,0,0,.07)`
- Medium: `0 10px 22px -10px rgba(12,48,80,.6)`
- Strong: `0 12px 26px -12px rgba(12,20,40,.32)`
- Scan ring: `0 12px 26px -8px rgba(12,48,80,.55)`

### Borders

- Subtle: 1px solid `#ececee`
- Standard: 1.5px solid `#e7eaee`
- Active: 1.5px solid `#0c3050` (highlight)

---

## Assets & Data

### Icons

All icons are inline SVG (no external icon library in prototype):
- Lock (rectangular, 2.2px stroke)
- Chevron right (chevron, 2.2px stroke)
- Checkmark (in circle, 3.4px stroke)
- Signal bars (4 bars, varying heights)
- WiFi (3 arcs)
- Battery (rectangle with fill indicator)
- Home (house outline)
- Clock (circle + hands)
- Tag (label icon)
- Sliders (two sliders side-by-side)
- Shop (storefront)
- Family (silhouettes)
- Friend (two people)
- Edit (pencil)

### Data (May 2026 Report)

**Totals**:
- Money in: 162,100 RWF
- Money out: 182,450 RWF
- Net: −20,350 RWF
- Fees: 1,270 RWF

**Categories** (7 segments, donut):
- Shopping & retail: 53,700 RWF (29.4%)
- Local shop/vendor: 48,200 RWF (26.4%)
- Loan repayment: 38,150 RWF (20.9%)
- Transfers to people: 37,800 RWF (20.7%)
- Airtime & data: 2,100 RWF (1.2%)
- Electricity: 2,000 RWF (1.1%)
- Fuel: 500 RWF (0.3%)

**Top Recipients** (6):
- Mokash: 2 payments, 38,150 RWF, Loan repayment
- Patricie: 10 payments, 20,600 RWF, Local shop
- Esperance: 8 payments, 14,600 RWF, Family
- Aline: 6 payments, 11,200 RWF, Local shop
- JMV: 5 payments, 9,400 RWF, Friend
- Eric: 4 payments, 7,800 RWF, Friend

**Weekly Spending** (5 weeks):
- Week 1: 31,200 RWF
- Week 2: 38,900 RWF
- Week 3: 28,900 RWF
- Week 4: 62,300 RWF (peak)
- Week 5: 21,200 RWF

**Merchants Seen During Scan**: 75 transactions

---

## Files

- **MoMo Insights.dc.html** — Main shell component (gallery + live phone frame, state machine)
- **MoMoScreen.dc.html** — Presentational screen component (all 10 screens, 1 child)
- **support.js** — Design Component runtime (injected by framework, no manual edits needed)

---

## Notes for Implementation

1. **Language support**: The prototype shows 3 languages (English, Kinyarwanda, Français). Store selection in state/localStorage; adapt all copy and RTL if needed (not fully mocked here).

2. **SMS scanning**: Prototype shows animation only. Real implementation needs to:
   - Request SMS permissions (platform-specific: iOS HealthKit, Android READ_SMS, etc.)
   - Parse MTN Mobile Money SMS format
   - Extract transaction data (sender/recipient code, amount, fee, timestamp)
   - Categorize transactions (heuristic matching or ML)
   - Return results to chat flow

3. **Merchant tagging**: Prototype stores selected category in `chatAnswers[]` array. Real implementation should:
   - Persist merchant→category mapping (local DB or cloud)
   - Reuse tags on subsequent months
   - Allow edit/update from Categories tab

4. **Payment flow**: Prototype shows paywall with "Unlock for 1,000 RWF" CTA. Real implementation needs:
   - MTN Mobile Money API integration (USSD or API-based)
   - Payment confirmation callback
   - Unlocked state persistence

5. **Historical reports**: Prototype shows 3 past months. Real implementation should:
   - Store/retrieve previous month reports from backend
   - Support re-scanning any month from Settings
   - Track spending trends

6. **Responsive design**: Prototype is iPhone-sized (390×844px). For production:
   - Decide if web/tablet support needed
   - Adapt layouts for landscape orientation
   - Test touch targets (44px minimum on mobile)

---

## Questions?

If the developer has questions about layout, behavior, or colors, refer to the detailed Screens section or the prototype files themselves. The prototype is the source of truth for visual intent.
