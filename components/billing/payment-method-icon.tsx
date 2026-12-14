import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { BillingPlan } from '@/lib/api/billing';

type PaymentMethod = BillingPlan['payment_methods'][number]['id'];

export function PaymentMethodIcon({ method, className }: { method: PaymentMethod; className?: string }) {
  if (method === 'google_pay') return <BrandImage src="/payment-icons/google-pay.svg" alt="Google Pay" className={className}/>;
  if (method === 'apple_pay') return <BrandImage src="/payment-icons/apple-pay.svg" alt="Apple Pay" className={className}/>;
  if (method === 'mpesa') return <BrandImage src="/payment-icons/mpesa.svg" alt="M-Pesa" className={className}/>;
  return (
    <span className={cn('flex items-center gap-1', className)} role="img" aria-label="Visa and Mastercard">
      <Image src="/payment-icons/visa.svg" alt="" width={28} height={20} className="h-5 min-w-0 flex-1 object-contain"/>
      <Image src="/payment-icons/mastercard.svg" alt="" width={28} height={20} className="h-5 min-w-0 flex-1 object-contain"/>
    </span>
  );
}

function BrandImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <Image src={src} alt={alt} width={150} height={62} className={cn('object-contain object-center', className)}/>;
}
