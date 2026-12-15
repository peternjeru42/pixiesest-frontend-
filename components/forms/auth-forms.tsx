'use client';

import * as React from 'react';
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, User, UserPlus } from 'lucide-react';
import styles from './auth-forms.module.css';

export type SignInValues = { email: string; password: string };
export type SignUpValues = { name: string; email: string; password: string };

export type GoogleButtonProps = {
  label?: string;
  onClick: () => void | Promise<void>;
  disabled?: boolean;
};

type SharedProps = {
  error?: string | null;
  socialControl?: React.ReactNode;
};

export function SignInForm({
  onSubmit,
  onForgotPassword,
  onCreateAccount,
  error,
  socialControl,
}: SharedProps & {
  onSubmit: (values: SignInValues) => void | Promise<void>;
  onForgotPassword: () => void;
  onCreateAccount: () => void;
}) {
  const id = React.useId();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ email, password });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.card} aria-labelledby={`${id}-title`}>
      <header className={styles.header}>
        <h1 id={`${id}-title`}>Welcome back</h1>
        <p>Sign in to your Droptop account.</p>
      </header>
      <div className={styles.content}>
        <SocialSection>{socialControl}</SocialSection>
        <form className={styles.form} onSubmit={submit} aria-busy={loading}>
          <fieldset className={styles.fields} disabled={loading}>
            <EmailField id={`${id}-email`} value={email} onChange={setEmail}/>
            <div>
              <div className={styles.labelRow}>
                <span className={styles.fieldLabel}>Password</span>
                <button type="button" className={styles.textButton} onClick={onForgotPassword}>Forgot password?</button>
              </div>
              <PasswordField id={`${id}-password`} label="" value={password} onChange={setPassword} autoComplete="current-password" placeholder="Enter your password"/>
            </div>
            {error ? <p className={styles.error} role="alert">{error}</p> : null}
            <button className={styles.submit} type="submit" disabled={loading}>
              {loading ? <><Loader2 className={styles.spinner} size={16}/> Signing in…</> : <>Sign in <ArrowRight size={16}/></>}
            </button>
          </fieldset>
        </form>
      </div>
      <footer className={styles.footer}>
        <p>New here? <button type="button" onClick={onCreateAccount}>Create an account</button></p>
      </footer>
    </section>
  );
}

export function SignUpForm({
  onSubmit,
  onSignIn,
  termsLabel,
  error,
  socialControl,
}: SharedProps & {
  onSubmit: (values: SignUpValues) => void | Promise<void>;
  onSignIn: () => void;
  termsLabel: React.ReactNode;
}) {
  const id = React.useId();
  const [values, setValues] = React.useState<SignUpValues>({ name: '', email: '', password: '' });
  const [accepted, setAccepted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);
  const update = (key: keyof typeof values, value: string) => setValues(current => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.name.trim().length < 2) return setLocalError('Enter your name to continue.');
    if (values.password.length < 8) return setLocalError('Use at least 8 characters for your password.');
    if (!accepted) return setLocalError('Accept the Terms of Service and Privacy Policy to continue.');
    setLocalError(null);
    setLoading(true);
    try {
      await onSubmit(values);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`${styles.card} ${styles.signupCard}`} aria-labelledby={`${id}-title`}>
      <header className={styles.header}>
        <div className={styles.signupHeaderRow}>
          <span className={styles.mark} aria-hidden="true"><UserPlus size={22} strokeWidth={1.5}/></span>
          <div className={styles.signupHeaderCopy}>
            <h1 id={`${id}-title`}>Create account</h1>
            <p>Start sharing client work beautifully with Droptop.</p>
          </div>
        </div>
      </header>
      <div className={styles.content}>
        <SocialSection>{socialControl}</SocialSection>
        <form className={styles.form} onSubmit={submit} aria-busy={loading}>
          <fieldset className={styles.fields} disabled={loading}>
            <NameField id={`${id}-name`} value={values.name} onChange={(value) => update('name', value)}/>
            <EmailField id={`${id}-email`} value={values.email} onChange={(value) => update('email', value)}/>
            <PasswordField id={`${id}-password`} label="Password" value={values.password} onChange={(value) => update('password', value)} autoComplete="new-password" placeholder="At least 8 characters"/>
            <label className={styles.terms}>
              <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)}/>
              <span>{termsLabel}</span>
            </label>
            {localError || error ? <p className={styles.error} role="alert">{localError ?? error}</p> : null}
            <button className={styles.submit} type="submit" disabled={loading}>
              {loading ? <><Loader2 className={styles.spinner} size={16}/> Creating account…</> : <>Create account <ArrowRight size={16}/></>}
            </button>
          </fieldset>
        </form>
      </div>
      <footer className={styles.footer}>
        <p>Already have an account? <button type="button" onClick={onSignIn}>Sign in</button></p>
      </footer>
    </section>
  );
}

function GoogleIcon() {
  return (
    <svg className={styles.googleIcon} viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.797 2.716v2.258h2.909c1.702-1.567 2.684-3.875 2.684-6.614Z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.468-.806 5.956-2.181l-2.909-2.258c-.806.54-1.835.859-3.047.859-2.344 0-4.328-1.585-5.037-3.714H.956v2.332A9 9 0 0 0 9 18Z"/>
      <path fill="#FBBC05" d="M3.963 10.706A5.41 5.41 0 0 1 3.682 9c0-.592.102-1.167.281-1.706V4.962H.956A9 9 0 0 0 0 9c0 1.452.347 2.827.956 4.038l3.007-2.332Z"/>
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.507.454 3.441 1.346l2.581-2.581C13.464.892 11.426 0 9 0A9 9 0 0 0 .956 4.962l3.007 2.332C4.672 5.165 6.656 3.58 9 3.58Z"/>
    </svg>
  );
}

export function GoogleButton({ label = 'Continue with Google', onClick, disabled = false }: GoogleButtonProps) {
  const [loading, setLoading] = React.useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await onClick();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      className={styles.googleButton}
      onClick={() => void handleClick()}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      <span className={styles.googleIconWrap}>
        {loading ? <Loader2 className={styles.spinner} size={18} aria-hidden="true"/> : <GoogleIcon/>}
      </span>
      <span>{loading ? 'Connecting…' : label}</span>
    </button>
  );
}

function SocialSection({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <><div className={styles.social}>{children}</div><div className={styles.divider}><span>or continue with email</span></div></>;
}

function EmailField({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={styles.field} htmlFor={id}>
      <span>Email address</span>
      <span className={styles.inputWrap}>
        <Mail className={styles.inputIcon} size={17} aria-hidden="true"/>
        <input id={id} className={styles.input} type="email" inputMode="email" value={value} onChange={(event) => onChange(event.target.value)} autoComplete="email" placeholder="you@example.com" required/>
      </span>
    </label>
  );
}

function NameField({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={styles.field} htmlFor={id}>
      <span>Name</span>
      <span className={styles.inputWrap}>
        <User className={styles.inputIcon} size={17} aria-hidden="true"/>
        <input id={id} className={styles.input} value={value} onChange={(event) => onChange(event.target.value)} autoComplete="name" placeholder="Alex Morgan" minLength={2} required/>
      </span>
    </label>
  );
}

function PasswordField({ id, label, value, onChange, autoComplete, placeholder }: { id: string; label: string; value: string; onChange: (value: string) => void; autoComplete: 'current-password' | 'new-password'; placeholder: string }) {
  const [visible, setVisible] = React.useState(false);
  return (
    <label className={styles.field} htmlFor={id}>
      <span>{label}</span>
      <span className={styles.inputWrap}>
        <Lock className={styles.inputIcon} size={17} aria-hidden="true"/>
        <input id={id} className={`${styles.input} ${styles.password}`} type={visible ? 'text' : 'password'} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} placeholder={placeholder} required/>
        <button type="button" className={styles.reveal} onClick={() => setVisible(current => !current)} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>
          {visible ? <EyeOff size={17} aria-hidden="true"/> : <Eye size={17} aria-hidden="true"/>}
        </button>
      </span>
    </label>
  );
}
