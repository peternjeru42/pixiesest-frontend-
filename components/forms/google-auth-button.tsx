'use client';

import * as React from 'react';
import Script from 'next/script';
import * as api from '@/lib/api';

type GoogleCredentialResponse = {
  credential?: string;
};

type GoogleButtonText = 'signin_with' | 'signup_with' | 'continue_with';
type GoogleAuthIntent = 'login' | 'signup';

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
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              shape?: 'rectangular' | 'pill' | 'circle' | 'square';
              text?: GoogleButtonText;
              width?: number;
            }
          ) => void;
          cancel: () => void;
        };
      };
    };
  }
}

export function GoogleAuthButton({ text, intent = 'login', redirectTo = '/dashboard', onError, onLoadingChange }: GoogleAuthButtonProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = React.useState(false);
  const [authenticating, setAuthenticating] = React.useState(false);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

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
    if (!scriptReady || !clientId || !containerRef.current || !window.google?.accounts?.id) {
      return;
    }

    const container = containerRef.current;
    container.innerHTML = '';

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredential,
      auto_select: false,
    });

    const buttonWidth = Math.min(Math.max(container.offsetWidth || 320, 240), 440);

    window.google.accounts.id.renderButton(container, {
      theme: 'outline',
      size: 'large',
      shape: 'rectangular',
      text,
      width: buttonWidth,
    });

    return () => {
      window.google?.accounts.id.cancel();
    };
  }, [clientId, handleCredential, scriptReady, text]);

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
        onReady={() => setScriptReady(true)}
      />
      <div className="relative min-h-12 w-full overflow-hidden rounded-[14px] border border-[#d2d2d7] bg-white [&_iframe]:!h-[46px]">
        <div
          ref={containerRef}
          aria-hidden={authenticating}
          className={`min-h-[46px] w-full [&>div]:mx-auto ${authenticating ? 'invisible' : ''}`}
        />
        {authenticating ? (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 inline-flex h-[46px] w-full items-center justify-center gap-2 bg-white text-sm font-semibold text-[#1d1d1f]"
          >
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#d8d1c4] border-t-[#171512]" aria-hidden="true" />
            Signing you in...
          </div>
        ) : null}
      </div>
    </>
  );
}
