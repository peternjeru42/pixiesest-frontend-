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
      <LoginForm redirectTo={redirectTo}/>
    </AuthLayout>
  );
}
