'use client';

import * as React from 'react';
import Script from 'next/script';
import * as api from '@/lib/api';
import { GoogleButton } from './auth-forms';

type GoogleCredentialResponse = {
  credential?: string;
};

type GoogleButtonText = 'signin_with' | 'signup_with' | 'continue_with';
type GoogleAuthIntent = 'login' | 'signup';

type GooglePromptMomentNotification = {
  isNotDisplayed: () => boolean;
  isSkippedMoment: () => boolean;
};

type GoogleAuthButtonProps = {
  text: GoogleButtonText;
  intent?: GoogleAuthIntent;
  redirectTo?: string;
  onError: (message: string) => void;
  onLoadingChange: (loading: boolean) => void;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
            auto_select?: boolean;
          }) => void;
          prompt: (callback?: (notification: GooglePromptMomentNotification) => void) => void;
          cancel: () => void;
        };
      };
    };
  }
}

export function GoogleAuthButton({ text, intent = 'login', redirectTo = '/dashboard', onError, onLoadingChange }: GoogleAuthButtonProps) {
  const [scriptReady, setScriptReady] = React.useState(false);
  const [initialized, setInitialized] = React.useState(false);
  const [authenticating, setAuthenticating] = React.useState(false);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const label = text === 'signup_with' ? 'Sign up with Google' : text === 'signin_with' ? 'Sign in with Google' : 'Continue with Google';

  const handleCredential = React.useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response.credential) {
        onError('Google did not return a sign-in credential.');
        onLoadingChange(false);
        return;
      }

      setAuthenticating(true);
      onLoadingChange(true);
      onError('');

      try {
        await api.googleAuth(response.credential, intent);
        window.location.replace(redirectTo);
      } catch (error) {
        if (intent === 'signup' && error instanceof api.ApiError && error.code === 'google_account_exists') {
          try {
            await api.googleAuth(response.credential, 'login');
            window.location.replace(redirectTo);
            return;
          } catch (loginError) {
            onError(loginError instanceof Error ? loginError.message : 'Google authentication failed');
            setAuthenticating(false);
            onLoadingChange(false);
            return;
          }
        }
        onError(error instanceof Error ? error.message : 'Google authentication failed');
        setAuthenticating(false);
        onLoadingChange(false);
      }
    },
    [intent, onError, onLoadingChange, redirectTo]
  );

  React.useEffect(() => {
    if (!scriptReady || !clientId || !window.google?.accounts?.id) {
      return;
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredential,
      auto_select: false,
    });
    setInitialized(true);

    return () => {
      setInitialized(false);
      window.google?.accounts.id.cancel();
    };
  }, [clientId, handleCredential, scriptReady]);

  const requestGoogleSignIn = React.useCallback(() => {
    const googleIdentity = window.google?.accounts?.id;
    if (!initialized || !googleIdentity) {
      onError('Google sign-in is still loading. Please try again.');
      return;
    }

    onError('');
    googleIdentity.prompt((notification) => {
      if (notification.isNotDisplayed()) {
        onError('Google sign-in could not open. Check your browser settings and try again.');
      } else if (notification.isSkippedMoment()) {
        onError('Google sign-in was dismissed. Please try again when you are ready.');
      }
    });
  }, [initialized, onError]);

  if (!clientId) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex h-12 w-full items-center justify-center rounded-[14px] border border-[#d2d2d7] bg-white text-sm font-semibold text-[#6e6e73]"
      >
        Google auth is not configured
      </button>
    );
  }

  return (
    <>
      <Script
        id="google-identity-services"
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
        onReady={() => setScriptReady(true)}
      />
      <GoogleButton
        label={authenticating ? 'Signing you in…' : label}
        onClick={requestGoogleSignIn}
        disabled={!initialized || authenticating}
      />
    </>
  );
}
