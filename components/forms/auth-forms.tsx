'use client';

import * as React from 'react';
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, User, UserPlus } from 'lucide-react';
import styles from './auth-forms.module.css';

export type SignInValues = { email: string; password: string };
export type SignUpValues = { firstName: string; lastName: string; email: string; password: string };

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
  const [values, setValues] = React.useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
  const [accepted, setAccepted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);
  const update = (key: keyof typeof values, value: string) => setValues(current => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.password.length < 8) return setLocalError('Use at least 8 characters for your password.');
    if (values.password !== values.confirmPassword) return setLocalError('Passwords do not match.');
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
        <span className={styles.mark} aria-hidden="true"><UserPlus size={23} strokeWidth={1.5}/></span>
        <h1 id={`${id}-title`}>Create account</h1>
        <p>Start sharing client work beautifully with Droptop.</p>
      </header>
      <div className={styles.content}>
        <SocialSection>{socialControl}</SocialSection>
        <form className={styles.form} onSubmit={submit} aria-busy={loading}>
          <fieldset className={styles.fields} disabled={loading}>
            <div className={styles.names}>
              <NameField id={`${id}-first-name`} label="First name" value={values.firstName} onChange={(value) => update('firstName', value)} autoComplete="given-name" placeholder="Alex"/>
              <NameField id={`${id}-last-name`} label="Last name" value={values.lastName} onChange={(value) => update('lastName', value)} autoComplete="family-name" placeholder="Morgan"/>
            </div>
            <EmailField id={`${id}-email`} value={values.email} onChange={(value) => update('email', value)}/>
            <PasswordField id={`${id}-password`} label="Password" value={values.password} onChange={(value) => update('password', value)} autoComplete="new-password" placeholder="At least 8 characters"/>
            <PasswordField id={`${id}-confirm`} label="Confirm password" value={values.confirmPassword} onChange={(value) => update('confirmPassword', value)} autoComplete="new-password" placeholder="Repeat your password"/>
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

function NameField({ id, label, value, onChange, autoComplete, placeholder }: { id: string; label: string; value: string; onChange: (value: string) => void; autoComplete: string; placeholder: string }) {
  return (
    <label className={styles.field} htmlFor={id}>
      <span>{label}</span>
      <span className={styles.inputWrap}>
        <User className={styles.inputIcon} size={17} aria-hidden="true"/>
        <input id={id} className={styles.input} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} placeholder={placeholder} minLength={2} required/>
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
