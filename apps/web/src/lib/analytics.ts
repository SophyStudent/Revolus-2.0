'use client';

import posthog from 'posthog-js';

const CONSENT_STORAGE_KEY = 'revolus_cookie_consent';
let initialized = false;

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) === 'accepted';
}

export function setAnalyticsConsent(accepted: boolean) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, accepted ? 'accepted' : 'rejected');
  if (accepted) {
    initAnalyticsIfConsented();
  } else if (initialized) {
    posthog.opt_out_capturing();
  }
}

export function initAnalyticsIfConsented() {
  if (typeof window === 'undefined' || initialized || !hasAnalyticsConsent()) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
    person_profiles: 'identified_only',
    capture_pageview: true,
    autocapture: false,
  });
  initialized = true;
}

export function trackEvent(eventName: string, properties: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;
  initAnalyticsIfConsented();
  if (initialized) {
    posthog.capture(eventName, {
      timestamp: new Date().toISOString(),
      ...properties,
    });
  }
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Event Tracked] ${eventName}:`, properties);
  }
}

export function identifyUser(
  userId: string,
  traits: { email?: string; organization?: string; plan?: string; role?: string }
) {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
  initAnalyticsIfConsented();
  if (initialized) {
    posthog.identify(userId, traits);
  }
}
