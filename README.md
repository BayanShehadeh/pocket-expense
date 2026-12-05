# Pocket Expense

Offline personal expense tracker built with React Native, Expo and TypeScript.
Users can record income and expenses, review their transaction history and see
their current balance. The app works entirely offline: no backend, no
authentication and no external APIs.

> Project status: in progress.

## Planned Features

- Dashboard with current balance, total income, total expenses and the five most recent transactions
- Add and edit transactions (title, amount, type, category, date, optional description) with validation
- Transaction history sorted by date (newest first) with search by title and filter by type
- Transaction details screen with edit and delete (with confirmation)
- Local persistence: data remains after closing and reopening the app

## Tech Stack

- React Native
- Expo
- TypeScript

## Libraries and Why They Were Installed

| Library | Installation command | Reason |
| --- | --- | --- |
| @react-navigation/native | `npx expo install @react-navigation/native` | Core library for navigation between screens |
| @react-navigation/bottom-tabs | `npx expo install @react-navigation/bottom-tabs` | Bottom tab bar to switch between Dashboard and History |
| @react-navigation/native-stack | `npx expo install @react-navigation/native-stack` | Stack navigation to the Form and Details screens with a back button |
| react-native-screens | `npx expo install react-native-screens` | Required by React Navigation for native screen performance on Android and iOS |
| react-native-safe-area-context | `npx expo install react-native-safe-area-context` | Prevents content from overlapping with notches and system bars, helps layouts adapt to different screen sizes |
| @react-native-async-storage/async-storage | `npx expo install @react-native-async-storage/async-storage` | Local storage so transactions persist after the app is closed (mandatory requirement) |
| @react-native-community/datetimepicker | `npx expo install @react-native-community/datetimepicker` | Native date picker for the add/edit transaction form |
| expo-crypto | `npx expo install expo-crypto` | Generates a unique id for each transaction using `randomUUID()` |
| @react-native-picker/picker | `npx expo install @react-native-picker/picker` | Dropdown to select a transaction category |

## Key Technical Decisions

- **Expo with TypeScript:** fast setup and a single codebase for Android and iOS.
- **AsyncStorage for persistence:** works with Expo Go on both platforms, unlike MMKV which requires a development build. Simple and sufficient for this app.
- **React Navigation (tabs + stack):** tabs for the two main screens, a stack for the form and details screens.
- **One shared form component:** the same form is used for adding and editing a transaction.
- **`npx expo install`:** used instead of `npm install` so Expo selects versions compatible with the installed SDK.

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go app on an Android or iOS device (or an Android emulator)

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

Scan the QR code with Expo Go.

## Tested Platforms

- [Android: fill in what you tested, e.g. physical device via Expo Go]
- [iOS: fill in, or write "not tested" if you had no device]

## Screenshots

[Add real screenshots of the Dashboard, History, Form and Details screens]

## Known Limitations

[Add any known limitations here, or write "None"]