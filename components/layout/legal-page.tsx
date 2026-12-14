import Link from 'next/link';
import { BrandLogo } from '@/components/brand/brand-logo';

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: Array<{ title: string; body: string }> }) {
  return (
    <main className="min-h-screen bg-[#f4f0eb] px-5 py-10 text-[#1d1d1f] sm:py-16">
      <article className="mx-auto max-w-3xl rounded-[28px] border border-white/80 bg-white/90 p-7 shadow-[0_24px_70px_rgba(65,51,39,0.10)] backdrop-blur-xl sm:p-12">
        <Link href="/" aria-label="Droptop home"><BrandLogo size={40}/></Link>
        <h1 className="mt-10 text-4xl font-semibold tracking-[-0.04em]">{title}</h1>
        <p className="mt-4 leading-7 text-[#6e6e73]">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map(section => <section key={section.title}><h2 className="text-xl font-semibold">{section.title}</h2><p className="mt-2 leading-7 text-[#515154]">{section.body}</p></section>)}
        </div>
        <p className="mt-12 text-sm text-[#6e6e73]">Questions can be sent through your Droptop account support channel.</p>
      </article>
    </main>
  );
}
