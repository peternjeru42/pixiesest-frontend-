import Link from 'next/link';
import {
  Download,
  Sparkles,
} from 'lucide-react';
import { SiteFooter } from '@/components/marketing/site-footer';
import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { PricingSection } from '@/components/marketing/pricing-section';
import { getRegionalPlans } from '@/lib/regional-pricing';

export const dynamic = 'force-dynamic';

const galleryImages = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80',
];

const masonryImages = [
  {
    src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80',
    className: 'row-span-2',
  },
];

export default async function Home() {
  const plans = await getRegionalPlans();
  return (
    <main className="min-h-screen bg-white font-sans text-[#1d1d1f]">
      <MarketingNavbar />

      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <h1 className="max-w-2xl text-[48px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#1d1d1f] sm:text-[64px] lg:text-[76px]">
            Share your work beautifully and professionally.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#515154]">
            Droptop is built for photographers and videographers who need a simple, polished way to deliver galleries, videos and client projects online.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              data-button
              className="inline-flex h-12 items-center justify-center gap-2 bg-[#1d1d1f] px-6 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              Get Started
            </Link>
            <Link
              href="/pricing"
              data-button
              className="inline-flex h-12 items-center justify-center border border-[#d2d2d7] bg-white px-6 text-sm font-semibold text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7]"
            >
              View Pricing
            </Link>
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden rounded-[28px] bg-[#f5f5f7]">
          <img
            src={galleryImages[0]}
            alt="Wedding gallery preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-[20px] bg-white/95 p-4 shadow-deep backdrop-blur sm:left-8 sm:right-8 sm:p-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#e5e5e7] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6e6e73]">Client Gallery</p>
                <h2 className="mt-1 text-3xl font-semibold leading-none tracking-[-0.03em]">Meghan & Desmond</h2>
              </div>
              <button className="inline-flex h-10 w-10 items-center justify-center bg-[#1d1d1f] text-white" aria-label="Download gallery">
                <Download size={17} />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {galleryImages.map((image) => (
                <img key={image} src={image} alt="" className="aspect-[4/5] rounded-[10px] object-cover" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="client-galleries" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="grid auto-rows-[120px] grid-cols-2 gap-3 overflow-hidden rounded-[24px] sm:auto-rows-[140px] sm:grid-cols-3 lg:auto-rows-[145px]">
            {masonryImages.map((image, index) => (
              <img
                key={image.src}
                src={image.src}
                alt={`Droptop gallery sample ${index + 1}`}
                className={`${image.className} h-full w-full rounded-[16px] object-cover`}
              />
            ))}
          </div>
          <div id="photo-video-delivery" className="flex scroll-mt-24 flex-col justify-center">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6e6e73]">Client Gallery</p>
            <h2 className="text-5xl font-semibold leading-none tracking-[-0.04em]">
              Send photos and videos your clients can open in seconds.
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-[#515154]">
              Upload your work, share a private link and let clients view, select and download their files from a clean gallery that looks good on phone and desktop.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Share with a simple link', 'Clients can pick favorites', 'Downloads stay organized', 'Looks professional on every screen'].map((item) => (
                <div key={item} className="flex items-center gap-3 border-t border-[#d2d2d7] pt-4 text-sm font-medium">
                  <Sparkles size={16} className="text-[#0071e3]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PricingSection plans={plans} />

      <SiteFooter/>
    </main>
  );
}
