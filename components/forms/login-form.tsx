'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as api from '@/lib/api';
import { GoogleAuthButton } from './google-auth-button';

type LoginFormProps = {
  redirectTo?: string;
};

export function LoginForm({ redirectTo = '/dashboard' }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [err, setErr] = React.useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr('');

    try {
      await api.login(email, password);
      router.replace(redirectTo);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Sign in failed');
      setLoading(false);
    }
  }

  return (
    <div className="mt-8">
      <div className="grid gap-3">
        <GoogleAuthButton text="continue_with" intent="login" redirectTo={redirectTo} onError={setErr} onLoadingChange={setGoogleLoading} />
      </div>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#d2d2d7]" />
        <span className="text-xs text-[#86868b]">or sign in with email</span>
        <div className="h-px flex-1 bg-[#d2d2d7]" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[13px] font-semibold text-[#424245]">Email address</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={18} strokeWidth={1.7} />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="h-14 rounded-[14px] border-[#c8d5e6] bg-[#f2f6fc] pl-12 pr-4 text-[15px] placeholder:text-[#9aa4b2] focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="password" className="text-[13px] font-semibold text-[#424245]">Password</Label>
            <Link href="/forgot-password" className="text-[13px] font-medium text-[#0066cc] hover:text-[#004f9f]">Forgot password?</Link>
          </div>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={18} strokeWidth={1.7} />
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              className="h-14 rounded-[14px] border-[#c8d5e6] bg-[#f2f6fc] pl-12 pr-14 text-[15px] placeholder:text-[#9aa4b2] focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-[#7d8fa8] hover:bg-white hover:text-[#1d1d1f]"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        {err && <div className="text-xs text-danger">{err}</div>}
        <Button size="lg" disabled={loading || googleLoading} className="mt-1 h-14 rounded-[14px] border-[#0071e3] bg-[#0071e3] text-base font-semibold text-white shadow-[0_8px_20px_rgba(0,113,227,0.18)] hover:bg-[#0066cc]">
          {loading ? 'Signing in...' : 'Sign in'}
          <ArrowRight size={16} />
        </Button>
      </form>
    </div>
  );
}
