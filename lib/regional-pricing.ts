import { headers } from 'next/headers';

export type RegionalPlan = {
  slug: 'free' | 'basic' | 'plus' | 'pro';
  identifier: string;
  name: string;
  amount_minor: number;
  price: string;
  currency: 'USD' | 'KES';
  billing_region: 'international' | 'kenya';
  interval: string;
  storage_limit_bytes: number;
  storage_gb: number;
  features: string[];
  display_order: number;
};

const FALLBACK_PLANS: Record<'international' | 'kenya', RegionalPlan[]> = {
  international: [
    fallbackPlan('free', 'Free', 0, 'USD', 5, 'international'),
    fallbackPlan('basic', 'Basic', 500, 'USD', 10, 'international'),
    fallbackPlan('plus', 'Plus', 1200, 'USD', 100, 'international'),
    fallbackPlan('pro', 'Pro', 2000, 'USD', 1000, 'international'),
  ],
  kenya: [
    fallbackPlan('free', 'Free', 0, 'KES', 5, 'kenya'),
    fallbackPlan('basic', 'Basic', 62700, 'KES', 20, 'kenya'),
    fallbackPlan('plus', 'Plus', 109900, 'KES', 100, 'kenya'),
    fallbackPlan('pro', 'Pro', 249900, 'KES', 500, 'kenya'),
  ],
};

function fallbackPlan(
  slug: RegionalPlan['slug'],
  name: string,
  amountMinor: number,
  currency: RegionalPlan['currency'],
  storageGb: number,
  billingRegion: RegionalPlan['billing_region'],
): RegionalPlan {
  return {
    slug,
    identifier: billingRegion === 'kenya' ? `ke-${slug}` : slug,
    name,
    amount_minor: amountMinor,
    price: (amountMinor / 100).toFixed(2),
    currency,
    billing_region: billingRegion,
    interval: 'monthly',
    storage_limit_bytes: storageGb * 1024 ** 3,
    storage_gb: storageGb,
    features: [],
    display_order: ['free', 'basic', 'plus', 'pro'].indexOf(slug),
  };
}

export function requestCountryCode() {
  const requestHeaders = headers();
  const country = requestHeaders.get('cf-ipcountry') ?? requestHeaders.get('x-vercel-ip-country') ?? '';
  return /^[A-Z]{2}$/i.test(country) && !['XX', 'T1'].includes(country.toUpperCase()) ? country.toUpperCase() : '';
}

export function trustedGeoHeaders(countryCode: string): HeadersInit {
  const secret = process.env.REGIONAL_PRICING_PROXY_SECRET;
  if (!countryCode) return {};
  if (secret) {
    return {
      'X-Droptop-Country': countryCode,
      'X-Droptop-Geo-Secret': secret,
    };
  }
  return { 'X-Vercel-IP-Country': countryCode };
}

export async function getRegionalPlans(): Promise<RegionalPlan[]> {
  const countryCode = requestCountryCode();
  const region = countryCode === 'KE' ? 'kenya' : 'international';
  const apiBase = (process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000/api/v1').replace(/\/$/, '');

  try {
    const response = await fetch(`${apiBase}/billing/plans/`, {
      headers: trustedGeoHeaders(countryCode),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error(`Pricing API returned ${response.status}`);
    return (await response.json()) as RegionalPlan[];
  } catch {
    return FALLBACK_PLANS[region];
  }
}
