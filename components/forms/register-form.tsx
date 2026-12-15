'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/api';
import { getStoredAccessToken } from '@/lib/api/session';
import { GoogleAuthButton } from './google-auth-button';
import { SignUpForm, type SignUpValues } from './auth-forms';

export function RegisterForm({ selectedPlan }: { selectedPlan?: string }) {
  const router = useRouter();
  const [, setGoogleLoading] = React.useState(false);
  const [err, setErr] = React.useState('');
  const dashboardRoute = selectedPlan ? `/dashboard/billing?plan=${encodeURIComponent(selectedPlan)}` : '/dashboard';

  React.useEffect(() => {
    if (getStoredAccessToken()) router.replace(dashboardRoute);
  }, [dashboardRoute, router]);

  async function onSubmit(values: SignUpValues) {
    setErr('');
    try {
      const [firstName = '', ...remainingNames] = values.name.trim().replace(/\s+/g, ' ').split(' ');
      await api.register({
        firstName,
        lastName: remainingNames.join(' '),
        email: values.email,
        password: values.password,
        businessName: '',
      });
      const planQuery = selectedPlan ? `&plan=${encodeURIComponent(selectedPlan)}` : '';
      router.push(`/verify-email?email=${encodeURIComponent(values.email)}${planQuery}`);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Account creation failed');
    }
  }

  return (
    <SignUpForm
      onSubmit={onSubmit}
      onSignIn={() => router.push('/login')}
      error={err}
      termsLabel={<>I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.</>}
      socialControl={
        <GoogleAuthButton
          text="signup_with"
          intent="signup"
          redirectTo={dashboardRoute}
          onError={setErr}
          onLoadingChange={setGoogleLoading}
        />
      }
    />
  );
}
