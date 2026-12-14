'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/api';
import { getStoredAccessToken } from '@/lib/api/session';
import { GoogleAuthButton } from './google-auth-button';
import { SignInForm, type SignInValues } from './auth-forms';

type LoginFormProps = {
  redirectTo?: string;
};

export function LoginForm({ redirectTo = '/dashboard' }: LoginFormProps) {
  const router = useRouter();
  const [, setGoogleLoading] = React.useState(false);
  const [err, setErr] = React.useState('');

  React.useEffect(() => {
    if (getStoredAccessToken()) router.replace(redirectTo);
  }, [redirectTo, router]);

  async function onSubmit(values: SignInValues) {
    setErr('');
    try {
      await api.login(values.email, values.password);
      router.replace(redirectTo);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Sign in failed');
    }
  }

  return (
    <SignInForm
      onSubmit={onSubmit}
      onForgotPassword={() => router.push('/forgot-password')}
      onCreateAccount={() => router.push('/register')}
      error={err}
      socialControl={
        <GoogleAuthButton text="continue_with" intent="login" redirectTo={redirectTo} onError={setErr} onLoadingChange={setGoogleLoading} />
      }
    />
  );
}
