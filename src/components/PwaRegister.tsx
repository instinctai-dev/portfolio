"use client";
import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export default function PwaRegister() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [online, setOnline] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // تسجيل الـ Service Worker (في نسخة الإنتاج بس)
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try { dismissed = localStorage.getItem("pwa-dismissed") === "1"; } catch {}
    if (standalone || dismissed) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
      setHidden(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) { setIosHint(true); setHidden(false); }

    const onInstalled = () => { setDeferred(null); setHidden(true); };
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // show the banner only after the visitor has scrolled well down the page
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.5) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    setOnline(navigator.onLine);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);

  const dismiss = () => {
    setHidden(true);
    try { localStorage.setItem("pwa-dismissed", "1"); } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    setHidden(true);
  };

  return (
    <>
      {!online && (
        <div className="fixed inset-x-0 top-0 z-[60] bg-amber-500 py-1 text-center text-xs font-semibold text-black">
          You&apos;re offline — showing saved pages
        </div>
      )}

      {scrolled && !hidden && (deferred || iosHint) && (
        <div className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-brand/40 bg-panel/95 p-3 pr-2 shadow-glow backdrop-blur">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bg font-mono text-brand">&lt;/&gt;</span>
          <div className="min-w-0 flex-1 text-xs leading-snug">
            <div className="text-sm font-semibold">Install Mohamed Nitro</div>
            {deferred ? (
              <span className="text-muted">Add the app to your home screen</span>
            ) : (
              <span className="text-muted">Tap <Share size={11} className="inline" /> then &quot;Add to Home Screen&quot;</span>
            )}
          </div>
          {deferred && (
            <button onClick={install} className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-bold text-bg">
              <Download size={13} /> Install
            </button>
          )}
          <button onClick={dismiss} aria-label="Dismiss" className="p-2 text-muted hover:text-white"><X size={16} /></button>
        </div>
      )}
    </>
  );
}
