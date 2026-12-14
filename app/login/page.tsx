import Link from 'next/link';
import { AuthLayout } from '@/components/layout/auth-layout';
import { LoginForm } from '@/components/forms/login-form';

type LoginPageProps = {
  searchParams?: {
    next?: string;
  };
};

function getSafeRedirectPath(path?: string) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) {
    return '/dashboard';
  }

  return path;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const redirectTo = getSafeRedirectPath(searchParams?.next);

  return (
    <AuthLayout centered>
      <div className="px-7 pb-8 pt-9 sm:px-10 sm:pt-10">
        <h1 className="font-display text-[34px] font-semibold leading-tight tracking-[-0.04em]">Welcome back</h1>
        <p className="mt-2 text-[15px] leading-6 text-[#6e6e73]">Sign in to your Droptop account.</p>
        <LoginForm redirectTo={redirectTo} />
      </div>
      <div className="border-t border-[#e5e5e7] px-6 py-7 text-center text-sm text-[#6e6e73]">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-semibold text-[#0066cc] hover:text-[#004f9f]">Sign up</Link>
      </div>
    </AuthLayout>
  );
}
