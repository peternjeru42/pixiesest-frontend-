import Link from 'next/link';
import { Check } from 'lucide-react';
import type { RegionalPlan } from '@/lib/regional-pricing';

const notes = {
  free: 'Everything you need to start delivering polished client galleries.',
  basic: 'Professional delivery tools for growing photographers.',
  plus: 'More room and reach for an active client workflow.',
  pro: 'Maximum capacity and advanced delivery for busy studios.',
};

const fallbackFeatures = {
  free: ['Unlimited galleries', 'Client favorites', 'Secure gallery sharing'],
  basic: ['All Free features', 'Custom branding', 'Full-resolution downloads', 'Commission-free sales'],
  plus: ['All Basic features', '1 hour of HD video', '500 campaign emails per month'],
  pro: ['All Plus features', '2 hours of 4K video', 'Bulk share collections', 'RAW photo support'],
};

export function PricingSection({ plans, standalone = false }: { plans: RegionalPlan[]; standalone?: boolean }) {
  const region = plans[0]?.billing_region ?? 'international';
  return (
    <section id="pricing" className={`${standalone ? 'min-h-[calc(100vh-78px)]' : ''} bg-[#f5f5f3] px-5 py-24 lg:px-8 lg:py-28`}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-[#0066cc]">Plans for every stage</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
            Simple plans. Serious delivery.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#515154]">
            Start with 5 GB at no cost, then move up when your client work needs more storage and advanced delivery tools.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const recommended = plan.slug === 'pro';
            const features = plan.features.length ? plan.features : fallbackFeatures[plan.slug];
            const price = plan.currency === 'KES'
              ? `KSh ${(plan.amount_minor / 100).toLocaleString('en-KE')}`
              : `$${(plan.amount_minor / 100).toLocaleString('en-US')}`;
            return (
              <article key={plan.identifier} className={`relative flex h-full flex-col rounded-[22px] border bg-white p-6 ${recommended ? 'border-[#1d1d1f] shadow-[0_20px_60px_rgba(0,0,0,0.10)]' : 'border-[#d2d2d0]'}`}>
                {recommended ? <span className="absolute right-4 top-4 rounded-full bg-[#1d1d1f] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-white">Recommended</span> : null}
                <h2 className="pr-24 text-lg font-semibold tracking-[-0.02em]">{plan.name}</h2>
                <div className="mt-6 flex flex-nowrap items-end gap-1 whitespace-nowrap">
                  <span className={`${plan.currency === 'KES' ? 'text-[30px]' : 'text-[35px]'} font-semibold leading-none tracking-[-0.045em]`}>{price}</span>
                  <span className="pb-0.5 text-xs text-[#6e6e73]">/month</span>
                </div>
                <p className="mt-5 text-[13px] font-semibold">{plan.storage_gb.toLocaleString()} GB storage</p>
                <p className="mt-3 min-h-[66px] text-[13px] leading-5 text-[#6e6e73]">{notes[plan.slug]}</p>
                <Link href={plan.slug === 'free' ? '/register' : `/register?plan=${plan.slug}`} data-button className={`mt-6 inline-flex h-11 items-center justify-center rounded-xl px-5 text-[13px] font-semibold text-white transition-colors ${recommended ? 'bg-[#1d1d1f] hover:bg-black' : 'bg-[#0071e3] hover:bg-[#0066cc]'}`}>
                  {plan.slug === 'free' ? 'Start free' : `Choose ${plan.name}`}
                </Link>
                <ul className="mt-6 flex-1 space-y-3 border-t border-[#e5e5e3] pt-5">
                  {features.map((feature) => <li key={feature} className="flex gap-2 text-[13px] leading-5 text-[#424245]"><Check size={15} className="mt-0.5 shrink-0 text-[#0071e3]" /><span>{feature}</span></li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-[#6e6e73]">
          {region === 'kenya' ? 'Prices are fixed in KES and billed monthly. M-Pesa is available at checkout.' : 'Prices are in USD and billed monthly.'} Cancel anytime.
        </p>
      </div>
    </section>
  );
}
