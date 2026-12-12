# Pocket Expense — Project Guide

Offline personal expense tracker (technical assignment). React Native + Expo + TypeScript.
No backend, no authentication, no external APIs. Everything is stored on the device.

Also read `AGENTS.md` (Expo version rules and commands).

## Scope

Build ONLY the mandatory features:

- Dashboard: balance, total income, total expenses, 5 most recent transactions, "Add transaction" button.
- Add / edit form (one shared component): title, amount, type, category, date, optional description.
- History: all transactions sorted newest first, search by title combined with type filter (All / Income / Expense).
- Details: all fields, edit, delete with confirmation.
- Empty states (first use + "no matches" with reset filters), validation, local persistence.

The only bonus features built are dark mode (see Theme below), currency selection (see Currency
below), monthly statistics and category chart (see Statistics below), CSV export (see CSV export
below) and unit tests (see Tests below). Do NOT build CSV import. Do NOT add a toast/snackbar component.

## Stack

- Expo SDK 58, React Native 0.88, TypeScript (strict).
- Navigation: React Navigation (`bottom-tabs` + `native-stack`).
- Storage: `@react-native-async-storage/async-storage`.
- Date input: `@react-native-community/datetimepicker` (iOS/Android only). On web,
  `DateField.web.tsx` uses the browser `<input type="date">` instead.
- Header height for keyboard offset: `useHeaderHeight()` from `@react-navigation/elements`.
- Ids: `expo-crypto` `randomUUID()`.
- CSV export: `expo-file-system` + `expo-sharing` (iOS/Android only).
- State: React Context + `useReducer` (no external state library).
- Install packages with `npx expo install <package>`, never `npm install <package>`.

## Folder structure

```
src/
  theme/              colors.ts, spacing.ts, typography.ts, radius.ts, shadows.ts, index.ts
  types/              transaction.ts, navigation.ts
  constants/          categories.ts, currencies.ts
  utils/              money.ts, date.ts, validation.ts, transactions.ts, csv.ts,
                      __tests__/ (one test file per util)
  services/storage/   transactionStorage.ts, themeStorage.ts, currencyStorage.ts
  services/export/      shareCsv.ts (+ shareCsv.web.ts)
  context/            TransactionsContext.tsx, ThemeContext.tsx, CurrencyContext.tsx
  hooks/              useTheme.ts, useCurrency.ts, useTransactions.ts, useTransactionSummary.ts,
                      useTransactionFilters.ts, useTransactionForm.ts, useCategoryOptions.ts,
                      useMonthlyStatistics.ts, useCsvExport.ts
  components/
    common/           Button, TextField, SearchField, SelectField, SegmentedControl, Card,
                      EmptyState, ScreenContainer, ScreenHeader, LoadingView, ConfirmDialog,
                      DateField (+ DateField.web, dateField.shared), ThemeToggleButton,
                      BottomSheet, OptionRow, CurrencySelector, MonthSwitcher, IconButton
    transactions/     TransactionListItem, TransactionForm, SummaryCards, IncomeExpenseCards,
                      CategoryField, CategoryPicker, CategoryChart, TypeToggle
  navigation/         RootNavigator.tsx (hydration gate + stack), TabNavigator.tsx,
                      navigationTheme.ts
  screens/            DashboardScreen, HistoryScreen, StatisticsScreen,
                      TransactionFormScreen, TransactionDetailsScreen
App.tsx               Providers + NavigationContainer only
```

## Data model

```ts
type TransactionType = 'income' | 'expense';

interface Transaction {
  id: string;            // expo-crypto randomUUID()
  title: string;         // trimmed, 1..60 chars
  amountCents: number;   // positive integer
  type: TransactionType;
  category: string;      // preset id from constants/categories.ts, or "custom:<Label>"
  date: string;          // 'YYYY-MM-DD' local date, never in the future
  description?: string;
  createdAt: string;     // ISO timestamp, sort tie-breaker
  updatedAt: string;     // ISO timestamp
}
```

## Rules

### Money
- Amounts are ALWAYS stored and calculated as integer cents (`amountCents`).
- All conversions live in `src/utils/money.ts` only:
  `parseAmountInput` (text -> cents | null), `centsToInputString`, `formatMoney`.
- Input accepts `.` or `,` as decimal separator, max 2 decimals, must be > 0, max 999,999,999.99.
- Display: `$1,820.00`, expenses `-$80.00`, income `+$2,000.00`.

### Dates
- Stored as `'YYYY-MM-DD'` (local date, no time) to avoid timezone shifts.
- Default to today. Future dates are NOT allowed:
  validation error `"Date cannot be in the future."` and the picker uses `maximumDate={today}`.
- Display: `Dec 3` in lists, `Dec 3, 2026` in details and form.

### Sorting
- `date` descending, then `createdAt` descending.

### Categories
- Separate lists for income and expense in `src/constants/categories.ts` (`id` + `label`).
  - Income: Salary, Freelance, Gift, Investment, Other.
  - Expense: Food, Transport, Bills, Shopping, Health, Entertainment, Other.
- Selected with `CategoryField`: a `SelectField` (looks like the other inputs, placeholder
  "Select category") that opens the `CategoryPicker` bottom sheet. No native picker.
- The sheet lists the presets of the selected type, the user's own categories, and
  "+ Add new category" (name 1..30 chars).
- Custom categories are stored inside the transaction as `"custom:<Label>"`; there is no
  separate category storage. `useCategoryOptions` derives them from saved transactions of the
  same type, so a custom category disappears when no transaction uses it.
- Adding a name that matches a preset or an existing custom category (case-insensitive)
  selects that one instead of creating a duplicate (`resolveCategoryName`).
- When the type changes and the selected preset is not in the new list, clear it.
  Custom categories are valid for both types.

### State and persistence
- `TransactionsContext` holds `transactions`, `isHydrated` and the actions
  `addTransaction`, `updateTransaction`, `deleteTransaction`, `getById`.
- Load from AsyncStorage once on startup; show a loading indicator until `isHydrated` is true.
- Persist the full array after every change. Storage key: `pocket-expense/transactions/v1`.
- On corrupt/unreadable data: start with an empty list and log the error.
- The context does NOT compute totals.

### Summary (totals)
- Pure functions in `src/utils/transactions.ts` (totals, sort, filter, recent).
- Exposed to screens through the `useTransactionSummary` hook (memoized).
- Totals are always derived from transactions, never stored.

### Navigation
```
RootStack (native-stack)
├─ MainTabs (headerShown: false)
│   ├─ Dashboard
│   ├─ History
│   └─ Statistics
├─ TransactionForm     { transactionId?: string }   // add or edit
└─ TransactionDetails  { transactionId: string }
```
- Pass ids, never whole objects. Screens read the latest data from the context.
- Tab screens: `headerShown: false`, in-content `ScreenHeader`, `ScreenContainer` with top edge.
  Stack screens: native header, `ScreenContainer edges={STACK_SCREEN_EDGES}`.
- `RootNavigator` renders `LoadingView` until `isHydrated` is true; screens never check it.
- After save: `goBack()` (add returns to the opening screen, edit returns to details).
- After delete: `goBack()` from details.

### Form, validation and keyboard
- `validateTransactionForm` in `src/utils/validation.ts` returns per-field errors.
- Required: title, type, category, date. Amount must be a valid positive number.
- Invalid input is never saved; user input is preserved; errors shown under each field
  plus "Please correct the highlighted fields." under the save button.
- Keyboard: `KeyboardAvoidingView` with `behavior="padding"` on BOTH platforms
  (Expo apps are edge-to-edge, so Android no longer resizes the window) and
  `keyboardVerticalOffset={useHeaderHeight()}` because the form sits under a native header.
  `ScrollView` with `keyboardShouldPersistTaps="handled"`, `decimal-pad` for amount,
  `returnKeyType="next"` focus chaining, `Keyboard.dismiss()` on save.
  Never set `softwareKeyboardLayoutMode: "pan"` together with `behavior="padding"`.

### Delete
- Confirm with the custom `ConfirmDialog` (`components/common`), styled like the assignment
  mockup: white card on a gray overlay, red "Delete" button first, light "Cancel" button second.
  It looks the same on Android, iOS and web (the native `Alert.alert` cannot be styled).
  Cancel, a tap outside the card and the Android back button close it without deleting.

### Theme (light / dark)
- `ThemeProvider` (`context/ThemeContext.tsx`): on first launch it follows the phone's
  appearance (`useColorScheme`); the ☀️/🌙 `ThemeToggleButton` on the Dashboard header switches
  the theme and saves the choice in AsyncStorage (key `pocket-expense/theme/v1`), which then
  overrides the system setting.
- `useTheme()` returns `{ scheme, isDark, colors, toggleScheme }`. Components never import a
  static palette: styles are built with `useThemedStyles(createStyles)` where
  `createStyles = (colors: ColorPalette) => StyleSheet.create({...})` is defined at module level.
- `lightColors` and `darkColors` in `theme/colors.ts` have the same keys (`ColorPalette`).
  The navigation theme, status bar and date picker follow the active scheme.

### Statistics
- Months are `'YYYY-MM'` keys (first 7 characters of `date`); helpers live in `utils/date.ts`.
- `useMonthlyStatistics` holds the selected month and reuses `calculateSummary` on the
  transactions of that month (`filterByMonth`). Nothing is stored.
- `CategoryChart` shows the expenses of the month by category (`calculateCategoryTotals`, highest
  first) as bars made of plain `View`s. No chart library.
- Starts at the current month. "Next" is disabled there, because future dates are not allowed.

### Currency
- One currency for the whole app, selected with `CurrencySelector` on the Dashboard header and saved
  as a code (key `pocket-expense/currency/v1`). Default: USD.
- It changes only the displayed symbol. Amounts are never converted and transactions never change.
- `formatMoney` and `formatSignedAmount` require the symbol: pass `currency.symbol` from `useCurrency()`.
- Only add currencies with 2 decimals to `constants/currencies.ts` (amounts are stored as cents).

### CSV export
- `buildCsv` in `utils/csv.ts` is pure. Columns: Date, Title, Type, Category, Amount, Currency,
  Description. Newest first; amounts are positive and the Type column gives the direction.
- It exports ALL transactions, never only the filtered ones. The History button is hidden when there
  are none.
- Keep the UTF-8 BOM (Arabic in Excel), the quoting and the `'` prefix against spreadsheet formulas.
- `shareCsv.ts` opens the share sheet; `shareCsv.web.ts` downloads the file. Failures show an inline
  error on History.

### Tests
- Jest with the `jest-expo` preset. Only the pure functions in `src/utils` are tested.
- When a util changes, update its test in `src/utils/__tests__/`.

### Code style
- Code, file names and comments in English.
- Reusable UI goes in `components/common`; transaction-specific UI in `components/transactions`.
- Styles use tokens from `src/theme`, no hard-coded colors or spacing in screens.

## Git workflow

- Remote `origin` already exists on GitHub, branch `main`.
- Small, separate commits: one logical change per commit
  (e.g. `chore: add theme tokens`, `feat: add transaction types`).
- Use Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
- The commit message contains ONLY the Conventional Commit message (subject and optional body).
  NEVER add a "Co-Authored-By: Claude" line or a "Generated with Claude Code" line.
  (`includeCoAuthoredBy: false` is set in `.claude/settings.json`, which is git-ignored.)
- Run `npx tsc --noEmit` and `npm test` before every commit. Do NOT commit if one fails.
- NEVER run `git push`. The user pushes manually.
- NEVER force push, amend, rebase or otherwise rewrite commit history.
- After each phase, report:
  1. The list of commits made (message + changed files).
  2. Ready-to-copy commands for the user to push:
     `git status`, `git log --oneline`, `git push origin main`.
  3. What the user should see on GitHub after pushing.

## Implementation phases

1. Remove picker library, update AGENTS.md, add CLAUDE.md.
2. `theme`, `types`, `constants`, `utils`.
3. `services/storage`, `TransactionsContext`, hooks.
4. Navigation with placeholder screens.
5. `components/common`.
6. Dashboard + History (search, filter, empty states).
7. Form: add / edit, validation, keyboard.
8. Details + delete.
9. Manual test of the acceptance scenarios, README (screenshots, tested platforms, limitations).

## Acceptance scenarios (verify before submission)

- [ ] 1. First launch: balance, income and expenses are all $0.
- [ ] 2. Add Salary $2,000 (income): balance and income become $2,000.
- [ ] 3. Add Groceries $80, Transport $25, Internet $75 (expenses).
- [ ] 4. Income $2,000; expenses $180; balance $1,820.
- [ ] 5. Edit Groceries $80 -> $90: balance $1,810.
- [ ] 6. Delete Transport $25: expenses $165; balance $1,835.
- [ ] 7. Search "Groceries" with Expense selected: only Groceries appears.
- [ ] 8. Close and reopen the app: remaining records and totals persist.
- [ ] 9. Empty title, zero, negative or non-numeric amount must not save.

## Commands

```bash
npx expo start      # dev server
npx tsc --noEmit    # typecheck (required before every commit)
npx expo lint       # lint
npm test            # unit tests (required before every commit)
```
