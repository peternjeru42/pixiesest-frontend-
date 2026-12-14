'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as api from '@/lib/api';
import { GoogleAuthButton } from './google-auth-button';

export function RegisterForm({ selectedPlan }: { selectedPlan?: string }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmation, setShowConfirmation] = React.useState(false);
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [err, setErr] = React.useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');

    if (form.password.length < 8) {
      setErr('Use at least 8 characters for your password.');
      return;
    }
    if (form.password !== confirmPassword) {
      setErr('The passwords do not match.');
      return;
    }
    if (!acceptedTerms) {
      setErr('Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    setLoading(true);

    try {
      await api.register(form);
      const planQuery = selectedPlan ? `&plan=${encodeURIComponent(selectedPlan)}` : '';
      router.push(`/verify-email?email=${encodeURIComponent(form.email)}${planQuery}`);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Account creation failed');
      setLoading(false);
    }
  }

  return (
    <div className="mt-7">
      <div className="grid gap-3">
        <GoogleAuthButton
          text="signup_with"
          intent="signup"
          redirectTo={selectedPlan ? `/dashboard/billing?plan=${encodeURIComponent(selectedPlan)}` : '/dashboard'}
          onError={setErr}
          onLoadingChange={setGoogleLoading}
        />
      </div>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#d2d2d7]" />
        <span className="text-xs text-[#86868b]">or sign up with email</span>
        <div className="h-px flex-1 bg-[#d2d2d7]" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="firstName" className="text-[13px] font-semibold text-[#424245]">First name</Label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={16} strokeWidth={1.7} />
              <Input
                id="firstName"
                autoComplete="given-name"
                value={form.firstName}
                onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                required
                placeholder="Alex"
                className="h-12 rounded-[13px] border-[#c8d5e6] bg-[#f7f9fc] pl-10 text-sm focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="lastName" className="text-[13px] font-semibold text-[#424245]">Last name</Label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={16} strokeWidth={1.7} />
              <Input
                id="lastName"
                autoComplete="family-name"
                value={form.lastName}
                onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                required
                placeholder="Morgan"
                className="h-12 rounded-[13px] border-[#c8d5e6] bg-[#f7f9fc] pl-10 text-sm focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="registerEmail" className="text-[13px] font-semibold text-[#424245]">Email address</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={17} strokeWidth={1.7} />
            <Input
              id="registerEmail"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
              className="h-12 rounded-[13px] border-[#c8d5e6] bg-[#f7f9fc] pl-11 text-sm focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="registerPassword" className="text-[13px] font-semibold text-[#424245]">Password</Label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={17} strokeWidth={1.7} />
            <Input
              id="registerPassword"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              minLength={8}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              required
              placeholder="Create a password"
              className="h-12 rounded-[13px] border-[#c8d5e6] bg-[#f7f9fc] pl-11 pr-11 text-sm focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#7d8fa8] hover:bg-white hover:text-[#1d1d1f]"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <p className="text-[11px] text-[#86868b]">At least 8 characters.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword" className="text-[13px] font-semibold text-[#424245]">Confirm password</Label>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7d8fa8]" size={17} strokeWidth={1.7} />
            <Input
              id="confirmPassword"
              type={showConfirmation ? 'text' : 'password'}
              autoComplete="new-password"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Repeat your password"
              className="h-12 rounded-[13px] border-[#c8d5e6] bg-[#f7f9fc] pl-11 pr-11 text-sm focus-visible:border-[#0071e3] focus-visible:ring-[#d6eaff]"
            />
            <button
              type="button"
              aria-label={showConfirmation ? 'Hide password confirmation' : 'Show password confirmation'}
              onClick={() => setShowConfirmation((value) => !value)}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#7d8fa8] hover:bg-white hover:text-[#1d1d1f]"
            >
              {showConfirmation ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-5 text-[#6e6e73]">
          <Checkbox checked={acceptedTerms} onCheckedChange={setAcceptedTerms} className="mt-0.5 shrink-0 rounded-[4px] data-[state=checked]:bg-[#0071e3]" />
          <span>I agree to the <Link href="#" className="font-medium text-[#0066cc] hover:text-[#004f9f]">Terms of Service</Link> and <Link href="#" className="font-medium text-[#0066cc] hover:text-[#004f9f]">Privacy Policy</Link>.</span>
        </label>
        {err && <div className="text-xs text-danger">{err}</div>}
        <Button size="lg" disabled={loading || googleLoading} className="mt-1 h-13 rounded-[14px] border-[#0071e3] bg-[#0071e3] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,113,227,0.18)] hover:bg-[#0066cc]">
          {loading ? 'Creating account...' : 'Create account'}
          <ArrowRight size={14} />
        </Button>
      </form>
    </div>
  );
}
