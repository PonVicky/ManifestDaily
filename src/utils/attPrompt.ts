import { Platform } from 'react-native';
import {
  getTrackingPermissionsAsync,
  requestTrackingPermissionsAsync,
} from 'expo-tracking-transparency';
import { Settings } from 'react-native-fbsdk-next';

let inFlight: Promise<void> | null = null;

async function run(): Promise<void> {
  try {
    const current = await getTrackingPermissionsAsync();
    const { granted } =
      current.status === 'undetermined'
        ? await requestTrackingPermissionsAsync()
        : current;

    await Settings.setAdvertiserTrackingEnabled(granted);
    Settings.initializeSDK();
  } catch {
    // Never throw or block navigation (e.g. Expo Go or unavailable native module).
  }
}

/**
 * Prompts for iOS App Tracking Transparency if status is still undetermined,
 * then syncs Meta advertiser tracking and initializes the Meta SDK.
 * Safe to call multiple times; never throws and is a no-op outside iOS.
 */
export function requestTrackingIfNeeded(): Promise<void> {
  if (Platform.OS !== 'ios') return Promise.resolve();
  if (!inFlight) {
    const promise = run().finally(() => {
      if (inFlight === promise) {
        inFlight = null;
      }
    });
    inFlight = promise;
  }
  return inFlight;
}
