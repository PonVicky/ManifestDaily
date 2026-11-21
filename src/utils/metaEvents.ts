import { AppEventsLogger } from 'react-native-fbsdk-next';

export function logMetaCompletedRegistration(): void {
  try {
    AppEventsLogger.logEvent(AppEventsLogger.AppEvents.CompletedRegistration);
  } catch {}
}

export function logMetaSubscribe(price: number, currency: string = 'INR'): void {
  try {
    AppEventsLogger.logEvent(AppEventsLogger.AppEvents.Subscribe, price, {
      [AppEventsLogger.AppEventParams.Currency]: currency,
    });
  } catch {}
}
