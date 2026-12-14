import Link from 'next/link';
import { AuthLayout } from '@/components/layout/auth-layout';
import { RegisterForm } from '@/components/forms/register-form';

const PAID_PLANS = new Set(['basic', 'plus', 'pro']);

export default function RegisterPage({ searchParams }: { searchParams?: { plan?: string } }) {
  const selectedPlan = searchParams?.plan && PAID_PLANS.has(searchParams.plan) ? searchParams.plan : undefined;
  return (
    <AuthLayout centered>
      <div className="px-7 pb-8 pt-9 sm:px-10 sm:pt-10">
        <h1 className="font-display text-[34px] font-semibold leading-tight tracking-[-0.04em]">Create account</h1>
        <p className="mt-2 text-[15px] leading-6 text-[#6e6e73]">Start sharing client work beautifully.</p>
        <RegisterForm selectedPlan={selectedPlan} />
      </div>
      <div className="border-t border-[#e5e5e7] px-6 py-7 text-center text-sm text-[#6e6e73]">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-[#0066cc] hover:text-[#004f9f]">Sign in</Link>
      </div>
    </AuthLayout>
  );
}
