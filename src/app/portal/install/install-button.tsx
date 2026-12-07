"use client";

import { useEffect, useState } from "react";

type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Installs Boring Portal on this phone, or shows the taps when the browser will not. */
export function InstallButton() {
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { standalone?: boolean };
    const alone = window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
    setInstalled(alone);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as Prompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (installed || done) {
    return <p className="text-sm text-slate-300">Boring Portal is on this phone. Open it from your home screen.</p>;
  }

  if (prompt) {
    return (
      <button
        type="button"
        onClick={async () => {
          await prompt.prompt();
          const choice = await prompt.userChoice;
          setPrompt(null);
          if (choice.outcome === "accepted") setDone(true);
        }}
        className="w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Install Boring Portal
      </button>
    );
  }

  if (ios) {
    return (
      <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-300">
        <li>Open this page in Safari.</li>
        <li>Tap Share.</li>
        <li>Tap Add to Home Screen, then Add.</li>
      </ol>
    );
  }

  return (
    <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-300">
      <li>Open portal.boringpe.com in Chrome on your phone.</li>
      <li>Tap the menu, then Install app or Add to Home screen.</li>
    </ol>
  );
}
