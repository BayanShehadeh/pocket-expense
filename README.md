# Pocket Expense

Offline personal expense tracker built with React Native, Expo and TypeScript.
Users can record income and expenses, review their transaction history and see
their current balance. The app works entirely offline: no backend, no
authentication and no external APIs. All data is stored on the device.

## Features

- **Dashboard:** current balance, total income and total expenses (calculated from saved
  transactions), the five most recent transactions and an "Add transaction" button.
- **Add / edit transaction:** one shared form with title, amount, type, category, date and an
  optional description. Every field is validated and errors are shown under the field.
- **Categories:** pick from ready-made income or expense categories in a bottom sheet, or add
  your own category name, which is then offered again next time.
- **History:** all transactions sorted newest first, search by title combined with a type
  filter (All / Income / Expense).
- **Details:** all saved fields, edit, and delete with a confirmation dialog.
- **Empty states:** a first-use message, and a "no matches" message with a "Reset filters" button.
- **Local persistence:** transactions remain after closing and reopening the app.
- **Dark mode (bonus):** follows the phone's light / dark setting on first launch; a sun / moon
  button on the Dashboard switches the theme, and the choice is remembered after restart.
- **Monthly statistics (bonus):** a Statistics tab with the income, expenses and net result of one
  month, and arrows to move between months.
- **Category chart (bonus):** a bar chart on the Statistics tab that shows how the expenses of the
  month are split between categories.
- **Currency selection (bonus):** a button on the Dashboard changes the currency shown in the whole
  app (USD, SYP, TRY, EUR, SAR), and the choice is remembered. Amounts are not converted.
- **CSV export (bonus):** a button on the History screen exports all transactions to a CSV file that
  opens in Excel or Google Sheets. Phones open the share sheet; browsers download the file.
- **Unit tests (bonus):** automated tests for the money, date, validation, transaction and CSV logic.

## Screenshots

Taken on Android while following the acceptance scenarios from the assignment, in order. These
were taken before the bonus features were added, so the currency and theme buttons and the
Statistics tab are not visible in them.

| 1. First launch | 2. Add salary $2,000 | 3–4. Add three expenses |
| --- | --- | --- |
| <img src="docs/screenshots/01-first-launch.png" width="230" alt="Dashboard on first launch, all totals $0"> | <img src="docs/screenshots/02-add-salary.png" width="230" alt="Balance and income $2,000"> | <img src="docs/screenshots/03-add-expenses.png" width="230" alt="Income $2,000, expenses $180, balance $1,820"> |
| All totals are $0 and an empty state is shown. | Balance and income become $2,000. | Expenses $180, balance $1,820. |

| 5. Edit Groceries $80 → $90 | 5. After the edit | 6. Delete Transport |
| --- | --- | --- |
| <img src="docs/screenshots/04-edit-transaction.png" width="230" alt="Edit form for Groceries"> | <img src="docs/screenshots/05-after-edit.png" width="230" alt="Balance $1,810"> | <img src="docs/screenshots/06-delete-confirmation.png" width="230" alt="Delete confirmation dialog"> |
| The shared form, filled with the saved values. | Balance $1,810. | Confirmation before deleting. |

| 6. After the delete | 9. Invalid input is not saved | Date picker |
| --- | --- | --- |
| <img src="docs/screenshots/07-after-delete.png" width="230" alt="Expenses $165, balance $1,835"> | <img src="docs/screenshots/08-validation.png" width="230" alt="Title is required error"> | <img src="docs/screenshots/09-date-picker.png" width="230" alt="Date picker with future dates disabled"> |
| Expenses $165, balance $1,835. | Errors under the field and under the save button. | Future dates are disabled. |

| History | 7. Search "Groceries" + Expense | Transaction details |
| --- | --- | --- |
| <img src="docs/screenshots/10-history.png" width="230" alt="History screen with all transactions"> | <img src="docs/screenshots/11-history-search.png" width="230" alt="Search for Groceries with the Expense filter, only Groceries is listed"> | <img src="docs/screenshots/12-details.png" width="230" alt="Details of the Groceries transaction"> |
| All transactions, newest first, with search and type filter. | Only Groceries appears. | All saved fields, with edit and delete. |

### Bonus features

| Statistics | Currency selection | Dark mode |
| --- | --- | --- |
| <img src="docs/screenshots/13-statistics.png" width="230" alt="Statistics screen with monthly totals and spending by category"> | <img src="docs/screenshots/14-currency.png" width="230" alt="Currency list opened from the dashboard"> | <img src="docs/screenshots/15-dark-mode.png" width="230" alt="Dashboard in dark mode"> |
| Totals of one month and spending by category. | Changes the symbol in the whole app. | Switched with the sun / moon button. |

## Getting Started

### Prerequisites

- Node.js (LTS) and npm
- One of the following:
  - the Expo Go app on an Android or iOS device,
  - an Android emulator or iOS simulator,
  - a web browser.

### Installation

```bash
git clone https://github.com/BayanShehadeh/pocket-expense.git
cd pocket-expense
npm install
```

### Run the app

```bash
npx expo start
```

Then:

- scan the QR code with Expo Go (Android) or the Camera app (iOS),
- or press `a` for an Android emulator, `i` for an iOS simulator, `w` for the web browser.

### Checks

```bash
npx tsc --noEmit   # typecheck
npx expo lint      # lint
npm test           # unit tests
```

The unit tests are in `src/utils/__tests__/`. They cover amount parsing and formatting, dates, form
validation, totals, sorting, the search + type filter and the CSV file, including the calculations from
acceptance scenarios 1–7 and the invalid input from scenario 9. They do not cover the screens or
storage, which were tested manually.

## Tested Platforms

| Platform | Device | How it was run | Result |
| --- | --- | --- | --- |
| Android (physical) | Samsung Galaxy A17 (SM-A175F) | Development build over USB (`npx expo run:android`) | ✅ Tested |
| Android (physical) | Samsung Galaxy A17 (SM-A175F) | Expo Go, QR code (`npx expo start`) | ✅ Tested |
| Android (emulator) | Pixel 8, Android API 37 | Development build (`npx expo run:android`) | ✅ Tested |
| Web | Desktop browser on Windows 11 | `npx expo start --web` | ✅ Tested |
| iOS | — | — | ❌ Not tested |

The acceptance scenarios from the assignment (totals, add, edit, delete, search with type
filter, persistence after restart and invalid input) were verified manually on the Android phone.

### About iOS

**iOS was not tested.** I searched for a way to test the app on iOS, but could not find one
that works in my setup:

- The iOS Simulator is part of Xcode, which runs only on a Mac. I develop on Windows.
- I did not have an iPhone to run the app with Expo Go.
- Testing in the web browser does not count as an iOS test, because the web version uses
  different components (for example, the browser date input instead of the iOS date picker).

**The good news:** every library used in the app officially supports iOS (React Navigation,
AsyncStorage, the date picker, safe area handling, Expo modules), and the code has no
Android-only parts. The same code already works on Android and on the web, so it is expected
to work on iOS as well.

To check it on an iPhone: install Expo Go, run `npx expo start` and scan the QR code with the
iPhone camera.

## Tech Stack

- React Native 0.88, Expo SDK 58, TypeScript (strict mode)
- React Navigation (bottom tabs + native stack)
- AsyncStorage for local persistence
- React Context + `useReducer` for state

## Libraries

| Library | Reason |
| --- | --- |
| `@react-navigation/native`, `bottom-tabs`, `native-stack` | Tabs for Dashboard, History and Statistics; a stack for the Form and Details screens with a native back button |
| `@react-navigation/elements` | `useHeaderHeight()` to offset the keyboard under the native header |
| `react-native-screens`, `react-native-safe-area-context` | Required by React Navigation; keep content clear of notches and system bars |
| `@react-native-async-storage/async-storage` | Local storage so transactions survive app restarts |
| `@react-native-community/datetimepicker` | Native date picker on Android and iOS |
| `expo-crypto` | `randomUUID()` for transaction ids |
| `expo-file-system`, `expo-sharing` | Write the exported CSV file and open the phone's share sheet |
| `@expo/vector-icons`, `expo-font` | Icons (tab bar, search, calendar, list items); `expo-font` loads the icon font in native builds |
| `react-dom`, `react-native-web`, `@expo/metro-runtime` | Run the same app in a web browser |
| `jest`, `jest-expo`, `@types/jest` | Unit tests (development only, not part of the app) |

All packages were installed with `npx expo install` so the versions match the Expo SDK.

## Project Structure

```
src/
  theme/          colors, spacing, typography, radius, shadows (design tokens)
  types/          Transaction model and navigation param types
  constants/      income and expense categories
  utils/          pure functions: money, dates, validation, totals/sort/filter, CSV
  services/       AsyncStorage read/write (transactions, theme and currency preferences),
                  CSV file sharing / download
  context/        TransactionsContext (state + actions + persistence), ThemeContext (light / dark),
                  CurrencyContext (selected currency)
  hooks/          useTheme, useCurrency, useMonthlyStatistics, useTransactions, useTransactionSummary, useTransactionFilters, useTransactionForm, useCsvExport
  components/     common/ (reusable UI) and transactions/ (transaction-specific UI)
  navigation/     root stack, tabs, navigation theme
  screens/        Dashboard, History, Statistics, TransactionForm, TransactionDetails
```

Screens only compose components and hooks. Business logic lives in `utils/` and `hooks/`.

## Key Technical Decisions

- **Money as integer cents.** Amounts are stored and summed as integers (`amountCents`) to avoid
  floating point errors (e.g. `0.1 + 0.2`). Parsing and formatting live only in `utils/money.ts`.
  Input accepts `.` or `,` as the decimal separator, up to 2 decimals.
- **Dates as `YYYY-MM-DD` local strings.** Storing a plain local date (no time) avoids timezone
  shifts where a transaction could move to the previous or next day. Future dates are not allowed.
- **Totals are derived, never stored.** Balance, income and expenses are computed from the
  transaction list with memoized pure functions, so they can never get out of sync after an
  add, edit or delete.
- **React Context + `useReducer`.** The app has one small piece of shared state, so an external
  state library was not needed. The context loads data once on startup and saves the full list
  after every change.
- **Loading gate.** The navigator shows a loading indicator until stored data has been loaded,
  so screens never render with an empty list by mistake.
- **Ids in navigation params.** Screens receive only a transaction id and read the latest data
  from the context, so the details screen updates immediately after an edit.
- **One shared form** for add and edit, with per-field validation. Invalid input is never saved
  and the user's input is preserved.
- **Keyboard handling.** `KeyboardAvoidingView` with `behavior="padding"` on both platforms (Expo
  apps are edge-to-edge, so Android no longer resizes the window), offset by the header height,
  plus a decimal keypad for the amount and "next" focus chaining between fields.
- **Custom categories without extra storage.** A custom category is saved inside the
  transaction as `custom:<Name>`, and the list of custom categories is derived from saved
  transactions. This keeps one storage key and one source of truth, and old data stays valid.
  Typing a name that already exists (e.g. "food") selects the existing category instead of
  creating a duplicate.
- **Custom delete confirmation.** A `ConfirmDialog` component (built on React Native `Modal`)
  replaces the native `Alert.alert`, which cannot be styled and ignores its buttons on web. It
  matches the app's design and looks the same on Android, iOS and web.
- **Platform-specific file for web.** The native date picker does not work on web, so
  `DateField.web.tsx` uses `<input type="date">`. Metro picks the `.web` file automatically.
- **Theming with a palette per scheme.** `lightColors` and `darkColors` share the same keys.
  A `ThemeProvider` picks the palette (saved choice first, otherwise the system setting) and
  components build their styles from it with `useThemedStyles`, so every screen, the navigation
  bar, the status bar and the date picker switch together without restarting the app.
- **One currency for the whole app, without conversion.** The app is offline and has no exchange
  rates, so the selected currency only changes the symbol. It is saved separately and the
  transactions stay untouched. All listed currencies have 2 decimals, like the stored cents.
- **Bar chart without a chart library.** The category chart needs only a label and a bar per
  category, so it is built with plain `View` components. Bars are also easier to compare than pie
  slices when there are many categories.
- **CSV export of all transactions.** The export ignores the active search and filter, so the file is
  always complete. It starts with a UTF-8 mark so Excel shows Arabic text correctly, and text that
  starts with `=`, `+`, `-` or `@` gets a leading `'` so a spreadsheet does not run it as a formula.
- **Unit tests on pure functions.** A mistake in the calculations or validation would show a wrong
  balance, so this logic is kept in pure functions without UI, which makes it fast and simple to test.
- **AsyncStorage instead of MMKV or SQLite.** It works in Expo Go without a development build and
  is fast enough for a personal transaction list.

## Known Limitations

- **No currency conversion:** changing the currency changes only the symbol ($100 becomes €100).
  All transactions share one currency, and currencies without 2 decimals (e.g. KWD, JPY) are not
  offered.
- **No backup or sync:** data lives only on the device. Uninstalling the app or clearing its
  storage deletes all transactions. They can be exported as CSV, but a CSV file cannot be imported
  back into the app.
- **Unreadable stored data:** if the saved data is corrupted, the app starts with an empty list
  and logs the error instead of crashing. The corrupted data is not recovered.
- **Silent save errors:** if writing to storage fails, the error is logged but the user is not
  notified.
- **Custom categories cannot be renamed or deleted:** a custom category disappears from the
  list only when no transaction uses it any more. Preset categories cannot be changed.
- **Search by title only:** search does not include the description or category.
- **Full list is saved on every change:** fine for a personal tracker, but would need a database
  (e.g. SQLite) for very large numbers of transactions.
- **Web:** the date input uses the browser's native date picker, so it looks different from
  the mobile version.
