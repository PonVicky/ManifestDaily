import { useEffect, useRef } from 'react';
import { Tabs, useSegments } from 'expo-router';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useAppStore';
import { requestTrackingIfNeeded } from '../../src/utils/attPrompt';
import TabBar from '../../components/shared/TabBar';

export default function TabsLayout() {
  const { theme } = useTheme();
  const hasOnboarded = useAppStore((s) => s.hasOnboarded);
  const isPremium = useAppStore((s) => s.isPremium);
  const segments = useSegments();
  const didTriggerRef = useRef(false);

  useEffect(() => {
    if (didTriggerRef.current) return;
    if (!hasOnboarded || !isPremium) return;
    if (segments[0] !== '(tabs)') return;
    didTriggerRef.current = true;
    void requestTrackingIfNeeded();
  }, [hasOnboarded, isPremium, segments]);

  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: theme.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="affirmations" options={{ title: 'Affirm' }} />
      <Tabs.Screen name="focus" options={{ title: 'Focus' }} />
      <Tabs.Screen name="vault" options={{ title: 'Vault' }} />
      <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
    </Tabs>
  );
}
