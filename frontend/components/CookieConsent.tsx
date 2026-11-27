'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Analytics, type BeforeSend } from '@vercel/analytics/next';

const CONSENT_KEY = 'bitpesports-analytics-consent';
const CONSENT_CHANGE_EVENT = 'bitpesports:consent-change';
type Consent = 'accepted' | 'rejected' | null;

let sessionConsent: Consent = null;

function getConsent(): Consent {
  if (sessionConsent) return sessionConsent;
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'accepted' || saved === 'rejected') return saved;
  } catch {
    return null;
  }
  return null;
}

function subscribeConsent(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) {
      sessionConsent = null;
      if (event.key === null || (event.oldValue === 'accepted' && event.newValue !== 'accepted')) {
        window.location.reload();
        return;
      }
      onStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  };
}

const subscribeHydration = () => () => {};
const getHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;
const filterAnalytics: BeforeSend = (event) => getConsent() === 'accepted' ? event : null;

export default function CookieConsent() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const hydrated = useSyncExternalStore(subscribeHydration, getHydrationSnapshot, getServerHydrationSnapshot);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener('bitpesports:cookie-settings', openSettings);
    return () => window.removeEventListener('bitpesports:cookie-settings', openSettings);
  }, []);

  const chooseConsent = (choice: Exclude<Consent, null>) => {
    const wasAccepted = getConsent() === 'accepted';
    sessionConsent = choice;
    setSettingsOpen(false);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // The selection still applies until the page is closed.
    }
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    if (wasAccepted && choice === 'rejected') window.location.reload();
  };

  const showBanner = hydrated && (consent === null || settingsOpen);

  return (
    <>
      {hydrated && consent === 'accepted' && <Analytics beforeSend={filterAnalytics} />}
      {showBanner && (
        <aside className="cookie-consent-shell" aria-label="Cookie and analytics preferences">
          <div className="cookie-consent-card">
            <div className="space-y-2">
              <p className="font-label-mono-sm uppercase tracking-wider text-[#cdf200]">YOUR PRIVACY // OPTIONAL ANALYTICS</p>
              <h2 className="font-headline-sm uppercase text-white">Choose your analytics preference</h2>
              <p className="font-body-sm text-[#c2cad6] leading-relaxed">
                BITPeSports uses essential storage for this choice. Optional Vercel Analytics loads only if you accept; you can change this anytime in Cookie settings. See our{' '}
                <a className="underline" href="/privacy">Privacy policy</a>.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
              <button type="button" className="cookie-consent-secondary" onClick={() => chooseConsent('rejected')}>
                Reject optional
              </button>
              <button type="button" className="cookie-consent-primary" onClick={() => chooseConsent('accepted')}>
                Accept analytics
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}