import { Platform } from 'react-native';

// Android uses the same hard paywall as iOS at launch (see NavigationGuard
// in app/_layout.tsx). Keep this flag false so onboarding and paywall
// routing stay active on Android. iOS ignores it.
export const HIDE_ANDROID_PAYWALL = false;

// True when the paywall screen must not be navigated to on this device.
// Always false on iOS.
export const isPaywallHidden = (): boolean =>
  Platform.OS === 'android' && HIDE_ANDROID_PAYWALL;
