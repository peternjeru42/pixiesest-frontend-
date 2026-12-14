import Link from 'next/link';
import { ArrowRight, CheckCircle2, ClipboardCheck } from 'lucide-react';
import type { BlogArticle } from '@/lib/blog/content';
import { BlogFooter, BlogHeader } from './blog-shell';

type FeatureArticleProps = { article: BlogArticle; related: BlogArticle[] };

export function FeatureArticle({ article, related }: FeatureArticleProps) {
  const feature = article.feature;
  if (!feature) return null;

  const publishedDate = article.publishedDate ?? '2026-12-14';
  const modifiedDate = article.modifiedDate ?? publishedDate;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.description,
    datePublished: publishedDate,
    dateModified: modifiedDate,
    author: { '@type': 'Organization', name: 'Droptop Editorial' },
    publisher: { '@type': 'Organization', name: 'Droptop' },
    mainEntityOfPage: `/blog/${article.slug}`,
    image: article.hero.src,
  };

  return (
    <main className="min-h-screen bg-[#fbfaf7] text-[#181816]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
      <BlogHeader/>
      <article>
        <header className="mx-auto max-w-[1040px] px-5 pb-10 pt-12 lg:px-10 lg:pb-14 lg:pt-20">
          <nav className="text-xs text-[#77736b]" aria-label="Breadcrumb">
            <Link href="/blog" className="hover:text-[#181816]">Blog</Link><span className="mx-2">/</span><span>{article.category}</span>
          </nav>
          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77736b]">{article.primaryQuery}</p>
          <h1 className="mt-5 max-w-5xl text-[44px] font-semibold leading-[0.98] tracking-[-0.052em] sm:text-[60px] lg:text-[72px]">{article.h1}</h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-[#5f5c56]">{article.dek}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-6 text-xs text-[#706d66]">
            <span className="font-semibold text-[#181816]">By Droptop Editorial</span><span>Updated December 14, 2026</span><span>3 min read</span>
          </div>
        </header>

        <div className="mx-auto max-w-[820px] px-5 pb-16 lg:px-10 lg:pb-24">
          <div className="blog-prose text-[17px] leading-8">{feature.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>

          <section className="mt-14 rounded-[22px] border border-[#c8d5c5] bg-[#edf3eb] p-6 sm:p-8" aria-labelledby="quick-answer">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#456044]">The quick answer</p>
            <h2 id="quick-answer" className="sr-only">The quick answer</h2>
            {feature.quickAnswer.map(paragraph => <p key={paragraph} className="mt-4 text-[17px] leading-8">{paragraph}</p>)}
          </section>

          <section className="mt-14" aria-labelledby="feature-comparison">
            <div className="blog-prose"><h2 id="feature-comparison">Comparison table</h2></div>
            <div className="mt-6 overflow-x-auto rounded-[18px] border border-black/10 bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-[#eeece6] text-[10px] uppercase tracking-[0.13em] text-[#65625c]">
                  <tr><th className="p-4">Feature</th>{feature.columns.map(column => <th key={column} className="p-4">{column}</th>)}</tr>
                </thead>
                <tbody>
                  {feature.comparisonRows.map(row => (
                    <tr key={row.label} className="border-t border-black/10 align-top">
                      <th scope="row" className="p-4 font-semibold">{row.label}</th>
                      {row.values.map((value, index) => <td key={`${row.label}-${feature.columns[index]}`} className="p-4 text-[#5f5c56]">{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#77736b]">Competitor prices are approximate as of this writing. Billing terms, promotions, taxes, and feature gates may change; verify the current plan before purchasing.</p>
          </section>

          <section className="mt-14" aria-labelledby="why-it-matters">
            <div className="blog-prose"><h2 id="why-it-matters">Why this feature changes the plan</h2></div>
            <ul className="mt-6 space-y-3">
              {feature.whyBullets.map(bullet => (
                <li key={bullet} className="flex gap-3 rounded-[16px] border border-black/10 bg-white p-5 text-[15px] leading-7"><CheckCircle2 size={18} className="mt-1 shrink-0 text-[#426047]"/><span>{bullet}</span></li>
              ))}
            </ul>
          </section>

          <section className="mt-14" aria-labelledby="droptop-alternative">
            <div className="blog-prose"><h2 id="droptop-alternative">The Droptop alternative</h2>{feature.alternative.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          </section>

          <section className="mt-14" aria-labelledby="before-switching">
            <div className="blog-prose"><h2 id="before-switching">What to verify before switching</h2></div>
            <ul className="mt-6 space-y-3">
              {feature.checklistBullets.map(bullet => (
                <li key={bullet} className="flex gap-3 rounded-[16px] bg-[#efede7] p-5 text-[15px] leading-7"><ClipboardCheck size={18} className="mt-1 shrink-0 text-[#5d6459]"/><span>{bullet}</span></li>
              ))}
            </ul>
          </section>

          <section className="mt-14 rounded-[22px] bg-[#181816] p-7 text-white sm:p-9">
            <p className="text-xl font-medium leading-8">{feature.cta}</p>
            <Link href="https://www.droptop.app" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#181816]">Compare Droptop plans <ArrowRight size={15}/></Link>
          </section>

          <p className="mt-4 text-right text-xs text-[#8a867e]">Word count: {feature.wordCount}</p>
          <section className="mt-14 border-t border-black/10 pt-10" aria-labelledby="feature-related">
            <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#77736b]">Internal links</p>
            <h2 id="feature-related" className="mt-3 text-2xl font-semibold tracking-[-0.03em]">Related feature guides</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {related.slice(0, 2).map(item => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="group rounded-[16px] border border-black/10 bg-white p-5">
                  <span className="text-base font-semibold leading-6 group-hover:underline group-hover:underline-offset-4">{item.primaryQuery}</span>
                  <span className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#6e6a63]">Read article <ArrowRight size={13}/></span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
      <BlogFooter/>
    </main>
  );
}
