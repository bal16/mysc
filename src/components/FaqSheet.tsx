import { useEffect } from "react";
import { RiCloseLine } from "react-icons/ri";
import { clsx } from "clsx";

interface FaqSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const FaqSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="flex flex-col gap-2">
    <h3 className="text-base font-semibold tracking-tight">{title}</h3>
    <div className="flex flex-col gap-2 text-sm leading-relaxed text-foreground/80 [&_p]:m-0">
      {children}
    </div>
  </section>
);

export const FaqSheet = ({ isOpen, onClose }: FaqSheetProps) => {
  // Prevent scrolling on body when sheet is open (same pattern as SettingsSheet)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Always-mounted panel: FAQ content stays in the DOM from first render and
  // is only visually shown when the sheet is opened.
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        hidden={!isOpen}
        className={clsx(
          "fixed z-50 bg-surface text-foreground overflow-y-auto",
          "p-6 sm:p-8 flex flex-col gap-8",
          "shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] border border-border/50",
          "transform transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "portrait:inset-0 portrait:w-full portrait:max-w-none portrait:rounded-none portrait:h-full",
          "landscape:inset-y-0 landscape:right-0 landscape:w-96 landscape:max-w-[95vw] landscape:h-full landscape:rounded-none",
          "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
          !isOpen && "hidden"
        )}
        role="dialog"
        aria-modal={isOpen}
        aria-label="About and FAQ"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className={clsx(
              "w-10 h-10 flex items-center justify-center rounded-full bg-muted/50",
              "hover:bg-muted hover:scale-105 active:scale-95",
              "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "focus:outline-none focus:ring-2 focus:ring-primary/20"
            )}
            aria-label="Close FAQ"
          >
            <RiCloseLine className="w-5 h-5 text-foreground/80" />
          </button>
          <h2 className="text-2xl font-semibold tracking-tight flex-1">
            About &amp; FAQ
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          <FaqSection title="What is mysc.?">
            <p>
              mysc. is a fast, free score counter for badminton and other short
              games — ping pong (table tennis), volleyball, or an ad-hoc rally
              with friends. You decide the rules of your game; mysc. keeps the
              running score for Team A and Team B.
            </p>
          </FaqSection>

          <FaqSection title="How do I score points?">
            <p>
              Tap a team&apos;s side to add points — one point per tap by
              default. Tap the team letter to subtract a point if you tapped by
              mistake.
            </p>
            <p>
              In Settings you can correct either score directly and change how
              many points each tap adds (the step). Swap Sides flips which team
              is on the left, and Reset Score starts a new game from the + menu.
            </p>
          </FaqSection>

          <FaqSection title="Which score should we play to?">
            <p>
              mysc. does not enforce a winning target, so it works for any
              format. Badminton games are usually played first to 21 points,
              table tennis first to 11 — whatever target your group agrees on,
              the counting stays the same.
            </p>
          </FaqSection>

          <FaqSection title="Does it work offline?">
            <p>
              Yes. mysc. is an installable web app (PWA): after the first load
              it works offline, and you can add it to your home screen for
              one-tap access during a match. No account or sign-up is needed,
              and your scores and preferences stay on your device.
            </p>
          </FaqSection>
        </div>
      </div>
    </>
  );
};
