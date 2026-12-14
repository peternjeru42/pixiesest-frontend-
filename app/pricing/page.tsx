import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { PricingSection } from '@/components/marketing/pricing-section';
import { SiteFooter } from '@/components/marketing/site-footer';
import { getRegionalPlans } from '@/lib/regional-pricing';

export const dynamic = 'force-dynamic';

export default async function PricingPage() {
  const plans = await getRegionalPlans();
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <MarketingNavbar />
      <PricingSection plans={plans} standalone />
      <SiteFooter />
    </main>
  );
}
