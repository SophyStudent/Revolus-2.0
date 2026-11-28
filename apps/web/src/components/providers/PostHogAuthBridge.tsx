'use client';

import { useEffect } from 'react';
import { useOrganization, useUser } from '@clerk/nextjs';
import { identifyUser, initAnalyticsIfConsented } from '@/lib/analytics';

export function PostHogAuthBridge() {
  const { isSignedIn, user } = useUser();
  const { organization } = useOrganization();

  useEffect(() => {
    initAnalyticsIfConsented();
  }, []);

  useEffect(() => {
    if (isSignedIn && user) {
      identifyUser(user.id, {
        email: user.primaryEmailAddress?.emailAddress,
        organization: organization?.name,
        plan: 'starter',
      });
    }
  }, [isSignedIn, user, organization]);

  return null;
}
