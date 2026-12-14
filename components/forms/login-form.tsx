'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
  const [remember, setRemember] = React.useState(true);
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
    <div className="mt-12">
      <div className="grid gap-3">
        <GoogleAuthButton text="continue_with" intent="login" redirectTo={redirectTo} onError={setErr} onLoadingChange={setGoogleLoading} />
      </div>

      <div className="my-10 flex items-center gap-6">
        <div className="h-px flex-1 bg-[#d8d8d8]" />
        <span className="text-base text-[#9a9a9a]">Or use your email</span>
        <div className="h-px flex-1 bg-[#d8d8d8]" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email" className="sr-only">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email"
            className="h-[74px] rounded-none border-[#d5d5d5] bg-white px-6 text-xl placeholder:text-[#767676]"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password" className="sr-only">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Password"
              className="h-[74px] rounded-none border-[#d5d5d5] bg-white px-6 pr-14 text-xl placeholder:text-[#767676]"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-4 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-[#6d6d6d] hover:bg-[#f2f2f2] hover:text-[#171512]"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 py-1 text-[15px] text-[#555]">
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox checked={remember} onCheckedChange={setRemember} />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-medium text-[#08a88f] hover:text-[#078a76]">
            Lost Password?
          </Link>
        </div>
        {err && <div className="text-xs text-danger">{err}</div>}
        <Button size="lg" disabled={loading || googleLoading} className="mt-1 h-16 rounded-none border-[#20bca5] bg-[#20bca5] text-base font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#18aa94]">
          {loading ? 'Signing in...' : 'Log in'}
          <ArrowRight size={16} />
        </Button>
      </form>
    </div>
  );
}
