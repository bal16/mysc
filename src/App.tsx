import {
  Indicator,
  Indicators,
  MainLayout,
  SettingsSheet,
  FaqSheet,
  PWABadge,
  Onboarding,
} from "@/components";
import { ScoreProvider } from "@/providers";
import {
  useWakeLock,
  useHaptics,
  usePWAInstall,
  useTheme,
  useResetPreferences,
} from "@/hooks";
import {
  getOnboardingCompleted,
  getShowOnboardingAgain,
} from "@/utils/localStorage";
import {
  RiLightbulbFill,
  RiLightbulbLine,
  RiVolumeOffVibrateLine,
  RiVolumeVibrateLine,
} from "react-icons/ri";
import { useState } from "react";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(
    () => !getOnboardingCompleted() || getShowOnboardingAgain()
  );
  const wakeLock = useWakeLock();
  const haptics = useHaptics();
  const pwaInstall = usePWAInstall();
  const { resetTheme } = useTheme();
  const resetPreferences = useResetPreferences({
    resetTheme,
    wakeLock,
    haptics,
    onShowOnboarding: () => setShowOnboarding(true),
  });

  return (
    <div className="relative h-dvh overflow-hidden w-screen text-foreground">
      <ScoreProvider>
        <MainLayout
          onOpenSettings={() => setIsModalOpen(true)}
          onOpenFaq={() => setIsFaqOpen(true)}
        />
        <Indicators>
          <Indicator
            isSupported={wakeLock.isSupported}
            isEnabled={wakeLock.isEnabled}
            onToggle={wakeLock.toggle}
            activeIcon={<RiLightbulbFill className="h-4 w-4" />}
            inactiveIcon={<RiLightbulbLine className="h-4 w-4" />}
            label="Keep Screen Awake"
          />
          <Indicator
            isSupported={haptics.isSupported}
            isEnabled={haptics.isEnabled}
            onToggle={haptics.toggle}
            activeIcon={<RiVolumeVibrateLine className="h-4 w-4" />}
            inactiveIcon={<RiVolumeOffVibrateLine className="h-4 w-4" />}
            label="Haptic Feedback"
          />
        </Indicators>
        <SettingsSheet
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          wakeLock={wakeLock}
          haptics={haptics}
          onResetPreferences={resetPreferences}
        />
        <FaqSheet isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
        <PWABadge />
        {showOnboarding && (
          <Onboarding
            wakeLock={wakeLock}
            haptics={haptics}
            pwaInstall={pwaInstall}
            onComplete={() => setShowOnboarding(false)}
          />
        )}
      </ScoreProvider>
    </div>
  );
}

export default App;
