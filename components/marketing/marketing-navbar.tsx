'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, FolderHeart, Images, Menu, PlaySquare, X } from 'lucide-react';

const products = [
  { href: '/#client-galleries', title: 'Client Galleries', text: 'Deliver private, polished photo galleries.', icon: Images },
  { href: '/#photo-video-delivery', title: 'Photo & Video Delivery', text: 'Share full-resolution work in one place.', icon: PlaySquare },
  { href: '/#client-galleries', title: 'Favorites & Downloads', text: 'Keep client selections and delivery organized.', icon: FolderHeart },
];

export function MarketingNavbar() {
  const [productsOpen, setProductsOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center px-5 lg:px-8">
        <Link href="/" className="mr-auto flex items-center gap-2.5" aria-label="Droptop home">
          <span className="grid h-9 w-9 place-items-center bg-[#151515] text-sm font-semibold text-white">D</span>
          <span className="text-[15px] font-semibold tracking-[0.18em]">DROPTOP</span>
        </Link>

        <nav className="hidden h-full items-center gap-10 text-[15px] font-semibold text-[#363636] md:flex">
          <div className="relative flex h-full items-center" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
            <button
              type="button"
              className="flex h-full items-center gap-2"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((value) => !value)}
            >
              Products <ChevronDown size={17} className={`transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            {productsOpen ? (
              <div className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 border border-[#dedede] bg-white p-4 shadow-[0_22px_60px_rgba(0,0,0,0.14)]">
                <div className="grid grid-cols-3 gap-2">
                  {products.map((product) => {
                    const Icon = product.icon;
                    return (
                      <Link key={product.title} href={product.href} className="group p-5 transition-colors hover:bg-[#f5f5f3]" onClick={() => setProductsOpen(false)}>
                        <Icon size={21} strokeWidth={1.6} />
                        <div className="mt-5 text-sm font-semibold text-[#171717]">{product.title}</div>
                        <p className="mt-2 text-xs font-normal leading-5 text-[#6a6a6a]">{product.text}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
          <Link href="/#client-galleries">Sample</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>

        <div className="ml-auto hidden items-center gap-9 md:flex">
          <Link href="/login" className="text-[15px] font-semibold text-[#363636]">Log In</Link>
          <Link href="/register" data-button className="inline-flex h-12 items-center bg-[#20bca5] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#18aa94]">Get Started</Link>
        </div>

        <button type="button" className="ml-auto grid h-11 w-11 place-items-center border border-[#d8d8d8] md:hidden" aria-label="Toggle navigation" onClick={() => setMobileOpen((value) => !value)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen ? (
        <nav className="border-t border-[#e2e2e2] bg-white px-5 py-5 md:hidden">
          <div className="grid gap-1">
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Products</div>
            {products.map((product) => <Link key={product.title} href={product.href} className="px-3 py-3 text-sm font-semibold" onClick={() => setMobileOpen(false)}>{product.title}</Link>)}
            <Link href="/#client-galleries" className="px-3 py-3 text-sm font-semibold" onClick={() => setMobileOpen(false)}>Sample</Link>
            <Link href="/pricing" className="px-3 py-3 text-sm font-semibold" onClick={() => setMobileOpen(false)}>Pricing</Link>
            <Link href="/login" className="px-3 py-3 text-sm font-semibold" onClick={() => setMobileOpen(false)}>Log In</Link>
            <Link href="/register" data-button className="mt-3 inline-flex h-12 items-center justify-center bg-[#20bca5] px-6 text-sm font-semibold text-white" onClick={() => setMobileOpen(false)}>Get Started</Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
