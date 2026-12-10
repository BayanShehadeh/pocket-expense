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

## Screenshots

<!-- TODO: add real screenshots to docs/screenshots/ -->

| Dashboard | History | Add transaction |
| --- | --- | --- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![History](docs/screenshots/history.png) | ![Add transaction](docs/screenshots/add-transaction.png) |

| Validation | Details | Delete confirmation |
| --- | --- | --- |
| ![Validation errors](docs/screenshots/validation.png) | ![Details](docs/screenshots/details.png) | ![Delete confirmation](docs/screenshots/delete-confirmation.png) |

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
```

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
| `@react-navigation/native`, `bottom-tabs`, `native-stack` | Tabs for Dashboard and History; a stack for the Form and Details screens with a native back button |
| `@react-navigation/elements` | `useHeaderHeight()` to offset the keyboard under the native header |
| `react-native-screens`, `react-native-safe-area-context` | Required by React Navigation; keep content clear of notches and system bars |
| `@react-native-async-storage/async-storage` | Local storage so transactions survive app restarts |
| `@react-native-community/datetimepicker` | Native date picker on Android and iOS |
| `expo-crypto` | `randomUUID()` for transaction ids |
| `@expo/vector-icons`, `expo-font` | Icons (tab bar, search, calendar, list items); `expo-font` loads the icon font in native builds |
| `react-dom`, `react-native-web`, `@expo/metro-runtime` | Run the same app in a web browser |

All packages were installed with `npx expo install` so the versions match the Expo SDK.

## Project Structure

```
src/
  theme/          colors, spacing, typography, radius, shadows (design tokens)
  types/          Transaction model and navigation param types
  constants/      income and expense categories
  utils/          pure functions: money, dates, validation, totals/sort/filter
  services/       AsyncStorage read/write (transactions, theme preference)
  context/        TransactionsContext (state + actions + persistence), ThemeContext (light / dark)
  hooks/          useTheme, useTransactions, useTransactionSummary, useTransactionFilters, useTransactionForm
  components/     common/ (reusable UI) and transactions/ (transaction-specific UI)
  navigation/     root stack, tabs, navigation theme
  screens/        Dashboard, History, TransactionForm, TransactionDetails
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
- **AsyncStorage instead of MMKV or SQLite.** It works in Expo Go without a development build and
  is fast enough for a personal transaction list.

## Known Limitations

- **Single currency:** amounts are shown in US dollars (`$`) only.
- **No backup or sync:** data lives only on the device. Uninstalling the app or clearing its
  storage deletes all transactions.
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
