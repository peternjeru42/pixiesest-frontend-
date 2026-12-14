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
    <AuthLayout
      centered
    >
      <div className="text-center">
      <h1 className="font-display text-[38px] font-normal leading-tight tracking-[-0.02em]">Log in to Droptop</h1>
      <p className="mt-7 text-lg leading-6 text-[#555]">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-medium text-[#08a88f] hover:text-[#078a76]">
          Sign up
        </Link>
      </p>
      </div>
      <LoginForm redirectTo={redirectTo} />
    </AuthLayout>
  );
}
