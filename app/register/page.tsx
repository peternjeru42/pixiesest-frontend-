import { AuthLayout } from '@/components/layout/auth-layout';
import { RegisterForm } from '@/components/forms/register-form';

const PAID_PLANS = new Set(['basic', 'plus', 'pro']);

export default function RegisterPage({ searchParams }: { searchParams?: { plan?: string } }) {
  const selectedPlan = searchParams?.plan && PAID_PLANS.has(searchParams.plan) ? searchParams.plan : undefined;
  return (
    <AuthLayout centered>
      <RegisterForm selectedPlan={selectedPlan}/>
    </AuthLayout>
  );
}
