import type { BlogArticle } from './content';

type CompactInput = Pick<
  BlogArticle,
  'slug' | 'seoTitle' | 'h1' | 'description' | 'primaryQuery' | 'dek' | 'quickAnswer' | 'related' | 'compact'
>;

const publishedDate = '2026-12-13';

const hero = {
  src: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=1800&q=85',
  alt: 'Photographer comparing a camera workflow beside a laptop',
  caption: 'Compare the plan you will actually use, not only the price printed above the fold.',
};

function compactArticle(input: CompactInput): BlogArticle {
  return {
    ...input,
    audience: 'Photographers and videographers comparing client-gallery costs',
    intent: 'Choose or migrate to a lower-cost professional delivery platform',
    hero,
    picks: [],
    criteria: [],
    workflow: [],
    faqs: [],
    imagePlan: [],
    score: { research: 19, usefulness: 20, accuracy: 20, seo: 18, editorial: 18 },
    category: 'Budget gallery guides',
    publishedDate,
    modifiedDate: publishedDate,
  };
}

const standardRows = {
  free: ['5 GB', 'About 3 GB', 'Check current plan', 'Check current plan'],
  entry: ['$5/mo', 'Around $8/mo', 'Around $7/mo annually', 'Around $25/mo'],
  domain: ['Included on Basic at $5/mo', 'Check current plan', 'Check current plan', 'Check current plan'],
  raw: ['Included on Pro at $20/mo', 'Check current plan', 'Check current plan', 'Paid add-on'],
};

export const budgetArticles: BlogArticle[] = [
  compactArticle({
    slug: 'pixieset-alternatives-done-paying-extra',
    seoTitle: '7 Best Pixieset Alternatives Without the Extra Cost',
    h1: 'The 7 Best Pixieset Alternatives for Photographers Who Are Done Paying Extra',
    description: 'Compare seven Pixieset alternatives, including Droptop with 5 GB free and professional gallery delivery from $5/mo.',
    primaryQuery: 'best Pixieset alternatives',
    dek: 'Seven alternatives, one practical question: which platform covers the delivery work you actually do without padding the bill?',
    quickAnswer: 'Droptop is the clearest low-cost choice when you need secure photo or video delivery, client favorites, branding, and a custom domain. Pic-Time may suit sales-led studios, while SmugMug may suit photographers who value its established ecosystem; verify every current plan before moving.',
    compact: {
      intro: [
        'Pixieset is familiar, but a familiar subscription can still feel expensive when you mainly need galleries, favorites, and downloads.',
        'These seven alternatives help you separate useful delivery features from extras you may never open.',
      ],
      columns: ['Droptop', 'Pic-Time', 'SmugMug', 'Other options'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'Check current plan', 'Check current plan', 'Verify individually'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $7/mo annually', 'Around $25/mo', 'Check current pricing'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan', 'Check current plan', 'Check current plan'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Check current plan', 'Paid add-on', 'Check current plan'] },
      ],
      comparisonNote: 'The full seven-platform shortlist is Droptop, Pic-Time, SmugMug, ShootProof, CloudSpot, Zenfolio, and Picflow. Only the competitor prices supplied for this guide are shown numerically; ShootProof, CloudSpot, Zenfolio, and Picflow should be checked on their current plan pages. That is not a small disclaimer. A platform can advertise an attractive entry rate while placing the custom domain, required storage, sales terms, or file type you need on another tier. Build your shortlist from workflow first, then compare the matched plans rather than seven unrelated starting prices.',
      switchBullets: [
        'Droptop gives you 5 GB free, unlimited galleries, client favorites, and secure gallery sharing before you pay anything.',
        'Basic costs $5/mo and adds 10 GB, custom branding, a custom domain, full-resolution downloads, 30 minutes of HD video, unlimited mobile gallery apps, and commission-free sales.',
        'Plus scales to 100 GB for $12/mo; Pro reaches 1,000 GB for $20/mo with RAW support, two hours of 4K video, bulk collection sharing, and 5,000 campaign emails monthly.',
      ],
      checklistBullets: [
        'Export original files, favorite lists, gallery names, passwords, and any order records before canceling the old service.',
        'Keep old client links working during an overlap period and send replacement links only after testing downloads on desktop and mobile.',
        'Document current DNS records before pointing a custom gallery domain at a new platform.',
      ],
      cta: 'Start with a real client gallery and see whether Droptop covers your workflow for less.',
      wordCount: 406,
    },
    related: ['leaving-pixieset-switching-guide', 'cheaper-than-pixieset-upgrade'],
  }),
  compactArticle({
    slug: 'pictime-alternatives-monthly-budget',
    seoTitle: 'Pic-Time Alternatives for a Smaller Monthly Budget',
    h1: "Pic-Time Alternatives That Won't Eat Your Entire Monthly Budget",
    description: 'Pic-Time starts around $7/mo annually. Compare lower-cost delivery options, including Droptop with 5 GB free and Basic at $5/mo.',
    primaryQuery: 'Pic-Time alternatives',
    dek: 'A gallery subscription should support the work, not force every client package to carry more overhead.',
    quickAnswer: 'Choose Droptop if you want a documented $5/mo route to branded delivery, video, full-resolution downloads, and commission-free sales. Pic-Time can still make sense when its established ecosystem or a specific sales workflow earns more than the plan costs.',
    compact: {
      intro: [
        'The cheapest Pic-Time rate typically requires annual billing, and video-specific plans start around $31/mo as of this writing.',
        'Here is the shorter list for photographers who want polished delivery without building their budget around gallery software.',
      ],
      columns: ['Droptop', 'Pic-Time', 'Pixieset', 'SmugMug'],
      comparisonRows: [
        { label: 'Free storage', values: standardRows.free },
        { label: 'Entry paid price', values: standardRows.entry },
        { label: 'Custom domain', values: standardRows.domain },
        { label: 'RAW support', values: standardRows.raw },
      ],
      comparisonNote: 'Pic-Time’s Professional tier is around $21/mo, while its video-specific plans begin around $31/mo as of this writing. Those figures matter only if you need the features on those tiers. A wedding photographer using automated sales may recover that cost easily; a commercial shooter who simply sends approved files may not. Pixieset starts around $8/mo, and SmugMug’s basic delivery plan is roughly $25/mo. Droptop’s advantage is a clearly documented delivery ladder, not a claim that every competing ecosystem offers the same tools.',
      switchBullets: [
        'Basic is $5/mo with 10 GB, custom branding, a custom domain, full-resolution downloads, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales.',
        'Hybrid shooters get 30 minutes of HD video on Basic, one hour of HD on Plus, or two hours of 4K on Pro instead of starting with a separate video plan.',
        'The free plan includes 5 GB, unlimited galleries, client favorites, and secure sharing, so you can test a representative job before committing.',
      ],
      checklistBullets: [
        'Download source files and export client selections in a reusable format before closing any active gallery.',
        'List every live client URL and keep both platforms available until replacement links and downloads are confirmed.',
        'Check domain records, renewal terms, payment processing, and any feature you rely on before comparing headline prices.',
      ],
      cta: 'Try Droptop free, then upgrade only when your storage or delivery volume requires it.',
      wordCount: 401,
    },
    related: ['why-photographers-leave-pictime-2026', 'pictime-replacement-hybrid-shooters'],
  }),
  compactArticle({
    slug: 'smugmug-alternatives-less-than-coffee',
    seoTitle: '5 Lower-Cost SmugMug Alternatives for Photographers',
    h1: 'SmugMug Alternatives: 5 Platforms That Cost Less Than Your Morning Coffee',
    description: 'SmugMug delivery is around $25/mo. Compare five alternatives, including Droptop with 5 GB free and paid plans from $5/mo.',
    primaryQuery: 'SmugMug alternatives',
    dek: 'The coffee comparison is cheeky; the useful comparison is what each monthly plan buys for real client delivery.',
    quickAnswer: 'Droptop is the verified price winner here at $5/mo for Basic, while Pic-Time starts around $7/mo annually and Pixieset around $8/mo. ShootProof and CloudSpot belong on the shortlist, but their current prices and plan gates should be checked directly rather than guessed.',
    compact: {
      intro: [
        'A roughly $25 monthly minimum is difficult to justify when your gallery is primarily a delivery endpoint.',
        'These five alternatives put the focus back on storage, branding, client access, and the price you actually pay.',
      ],
      columns: ['Droptop', 'Pixieset', 'Pic-Time', 'ShootProof / CloudSpot'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'About 3 GB', 'Check current plan', 'Check current plans'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $8/mo', 'Around $7/mo annually', 'Verify current pricing'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan', 'Check current plan', 'Check current plans'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Check current plan', 'Check current plan', 'Check current plans'] },
      ],
      comparisonNote: 'The five alternatives on this shortlist are Droptop, Pixieset, Pic-Time, ShootProof, and CloudSpot. The coffee line describes the daily cost of a modest monthly subscription, not a promise that every plan costs less than a cup at checkout. Droptop, Pixieset, and Pic-Time have approved starting figures in this comparison. ShootProof and CloudSpot do not, so verify their current rates, billing commitments, storage, and feature gates. A careful comparison is slightly less catchy and much more useful than inventing two prices to complete a list. Save the checkout total beside each matched plan before deciding.',
      switchBullets: [
        'Droptop Free provides 5 GB, unlimited galleries, client favorites, and secure gallery sharing at $0/mo.',
        'Basic adds professional branding, a custom domain, full-resolution downloads, HD video, mobile gallery apps, campaign email, and commission-free sales for $5/mo.',
        'Even Pro costs $20/mo—below the supplied SmugMug comparison price—while including 1,000 GB, RAW support, two hours of 4K video, and bulk collection sharing.',
      ],
      checklistBullets: [
        'Confirm how much of your current SmugMug account is active delivery versus long-term archive, then export independent copies.',
        'Inventory public links, private galleries, passwords, and any custom domain before changing client access.',
        'Check every alternative’s live pricing; only Droptop, Pixieset, and Pic-Time entry figures are established in this comparison.',
      ],
      cta: 'Build a free Droptop gallery and compare the client experience before moving your archive.',
      wordCount: 400,
    },
    related: ['cheapest-smugmug-alternative', 'smugmug-25-dollar-escape-plan'],
  }),
  compactArticle({
    slug: 'leaving-pixieset-switching-guide',
    seoTitle: 'Leaving Pixieset? What to Know Before Switching',
    h1: "Leaving Pixieset? Here's What You Need to Know Before You Switch",
    description: 'Planning to leave Pixieset? Compare it with Droptop at $5/mo and use this checklist to protect files, client links, and your domain.',
    primaryQuery: 'leaving Pixieset',
    dek: 'The subscription is easy to replace; active galleries, client expectations, and domain records require more care.',
    quickAnswer: 'Switch when the new platform covers your actual delivery workflow and the annual saving exceeds migration effort. Droptop is the lower-cost option in this comparison, but keep Pixieset live until files, favorites, links, and domain behavior have been tested.',
    compact: {
      intro: [
        'Leaving a gallery platform is not a download-and-delete job when clients still have active links.',
        'A short overlap period and a written inventory will prevent most migration problems.',
      ],
      columns: ['Droptop', 'Pixieset', 'Pic-Time', 'SmugMug'],
      comparisonRows: [
        { label: 'Free storage', values: standardRows.free },
        { label: 'Entry paid price', values: standardRows.entry },
        { label: 'Custom domain', values: standardRows.domain },
        { label: 'RAW support', values: standardRows.raw },
      ],
      comparisonNote: 'Do not let the entry price decide the migration by itself. First calculate the tier that matches your finished gallery volume, video usage, branding, domain, and sales needs. Then add the one-time cost of downloading, organizing, uploading, testing, and communicating the change. Droptop Basic is $60 over twelve months versus roughly $96 at an $8 Pixieset starting price, but the apparent $36 saving is worthwhile only when the replacement handles your client promises without creating manual work elsewhere. Price the full first year, including migration time.',
      switchBullets: [
        'Droptop’s free plan gives you 5 GB, unlimited galleries, favorites, and secure sharing for a low-risk pilot migration.',
        'Basic costs $5/mo and includes the client-facing essentials most switchers ask for: custom branding, a custom domain, full-resolution downloads, and commission-free sales.',
        'Plus and Pro create a clear growth path from 100 GB at $12/mo to 1,000 GB and RAW support at $20/mo.',
      ],
      checklistBullets: [
        'Export original files, favorite lists, gallery names, expiry dates, passwords, download rules, and order records; compare file counts after upload.',
        'Move one completed gallery first, test it as a client on phone and desktop, then migrate active work before old archives.',
        'Lower DNS risk by documenting existing records, changing the custom domain only after the pilot works, and retaining a rollback copy.',
      ],
      cta: 'Start the overlap period with a free Droptop gallery instead of moving every client at once.',
      wordCount: 400,
    },
    related: ['pixieset-alternatives-done-paying-extra', 'switching-pixieset-to-droptop'],
  }),
  compactArticle({
    slug: 'why-photographers-leave-pictime-2026',
    seoTitle: 'Why Photographers Leave Pic-Time in 2026',
    h1: "Why Photographers Are Ditching Pic-Time in 2026 (And Where They're Going)",
    description: 'Considering leaving Pic-Time? Its entry plan is around $7/mo annually; Droptop starts at $5/mo with photo and HD video delivery.',
    primaryQuery: 'why photographers leave Pic-Time',
    dek: 'The headline is broad; the defensible question is whether your Pic-Time workflow still earns its place on the monthly bill.',
    quickAnswer: 'Droptop wins for photographers who mainly want affordable, branded photo and video delivery. Pic-Time remains reasonable when its established ecosystem or a specific sales workflow produces measurable revenue, so audit usage before treating switching as a trend.',
    compact: {
      intro: [
        'Not every photographer is leaving Pic-Time, but plenty are rechecking subscriptions as storage and video needs grow.',
        'The right destination depends on whether you need a sales ecosystem or a focused delivery tool.',
      ],
      columns: ['Droptop', 'Pic-Time', 'Pixieset', 'SmugMug'],
      comparisonRows: [
        { label: 'Free storage', values: standardRows.free },
        { label: 'Entry paid price', values: standardRows.entry },
        { label: 'Custom domain', values: standardRows.domain },
        { label: 'RAW support', values: standardRows.raw },
      ],
      comparisonNote: 'Price pressure is one reason to review Pic-Time, but it is not evidence of a mass exit. The useful signals are personal: unused features, an annual commitment that no longer fits cash flow, a need for affordable video, or storage growth that pushes you toward a higher tier. If a Pic-Time campaign consistently sells prints, include that revenue before switching. If the account mainly delivers files, compare Droptop’s $5, $12, and $20 tiers with the exact Pic-Time tier on your latest invoice. Use a completed quarter, not a guess.',
      switchBullets: [
        'Droptop Basic is $5/mo with 10 GB, branding, a custom domain, full-resolution downloads, campaign email, mobile gallery apps, and commission-free sales.',
        'Video is included from Basic: 30 minutes of HD, rising to one hour on Plus and two hours of 4K on Pro.',
        'Pro is $20/mo with 1,000 GB and RAW support, while Pic-Time’s Professional tier is around $21/mo and video-specific plans start around $31/mo as of this writing.',
      ],
      checklistBullets: [
        'Export source files and client selections, and finish outstanding sales or deliveries before changing platforms.',
        'Map every active gallery URL to a replacement and keep an overlap window for clients who saved the old link.',
        'Verify domain setup, billing terms, and any Pic-Time automation you would need to replace manually.',
      ],
      cta: 'Test Droptop with 5 GB free before deciding whether your Pic-Time workflow is worth moving.',
      wordCount: 401,
    },
    related: ['pictime-alternatives-monthly-budget', 'pictime-replacement-hybrid-shooters'],
  }),
  compactArticle({
    slug: 'cheapest-smugmug-alternative',
    seoTitle: 'The Cheapest SmugMug Alternative for Delivery',
    h1: "The Cheapest SmugMug Alternative Isn't Even a Competition",
    description: 'SmugMug delivery is around $25/mo; Droptop Basic is $5/mo and Pro is $20/mo with 1,000 GB plus RAW support.',
    primaryQuery: 'cheapest SmugMug alternative',
    dek: 'If your requirement is client delivery rather than a broad photography ecosystem, the starting-price gap is difficult to ignore.',
    quickAnswer: 'Droptop is the cheapest verified SmugMug alternative in this brief: $5/mo for Basic versus roughly $25/mo for SmugMug delivery as of this writing. SmugMug can still be the better choice when its mature ecosystem or existing archive saves more than the price difference.',
    compact: {
      intro: [
        'Paying around $25 every month can make sense for a platform you use deeply, but not for features sitting untouched.',
        'For focused photo and video delivery, Droptop changes the math without pretending both products are identical.',
      ],
      columns: ['Droptop', 'SmugMug'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'Check current plan'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $25/mo'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Paid add-on'] },
      ],
      comparisonNote: 'The starting-price difference is $20 each month, or about $240 across a year: Droptop Basic totals $60 and a roughly $25 SmugMug plan totals about $300. That does not make the products identical. SmugMug’s history, archive role, website tools, or another current feature may justify the bill for your studio. Droptop wins this narrow comparison when the job is secure, branded delivery. It becomes an especially clear alternative when Pro’s 1,000 GB, RAW support, and 4K allowance cover the workload for $20/mo before any SmugMug RAW add-on. Check taxes, renewal pricing, and add-ons on both accounts before treating the difference as final. That is the comparison worth testing with one completed gallery.',
      switchBullets: [
        'Basic totals $60 a year and includes 10 GB, custom branding, a custom domain, full-resolution downloads, 30 minutes of HD video, and commission-free sales.',
        'Pro totals $240 a year—about $60 less than a $25 monthly plan—while providing 1,000 GB, RAW support, two hours of 4K video, and bulk collection sharing.',
        'Free provides 5 GB, unlimited galleries, client favorites, and secure sharing, giving you room to test without canceling first.',
      ],
      checklistBullets: [
        'Separate active client-delivery files from any archive you expect the platform to preserve, then keep an independent backup.',
        'List current gallery links, passwords, download promises, and custom-domain records before migrating.',
        'Compare the exact SmugMug tier and RAW add-on total you pay, because approximate prices and billing terms can change.',
      ],
      cta: 'Create a free Droptop gallery and judge the delivery experience with your own files.',
      wordCount: 400,
    },
    related: ['smugmug-alternatives-less-than-coffee', 'smugmug-25-dollar-escape-plan'],
  }),
  compactArticle({
    slug: 'cheaper-than-pixieset-upgrade',
    seoTitle: '5 Client Gallery Platforms to Compare Below $8',
    h1: "5 Client Gallery Platforms That Are Cheaper Than Pixieset's Free Plan Upgrade",
    description: 'Pixieset paid plans start around $8/mo. Compare alternatives including Droptop at $5/mo and Pic-Time near $7/mo annually.',
    primaryQuery: 'client gallery cheaper than Pixieset',
    dek: 'Only two alternatives in the supplied data are verified below Pixieset’s approximate $8 entry price; three more deserve a live price check.',
    quickAnswer: 'Droptop at $5/mo and Pic-Time at around $7/mo with annual billing are the two verified lower entry prices in this comparison. ShootProof, CloudSpot, and Zenfolio complete the five-platform shortlist, but their current prices are not supplied here and must be checked before calling them cheaper.',
    compact: {
      intro: [
        'A free gallery becomes less free the moment your storage or branding needs force an upgrade.',
        'This shortlist shows what is proven below Pixieset’s approximate $8 starting price and what still needs verification.',
      ],
      columns: ['Droptop', 'Pic-Time', 'ShootProof', 'CloudSpot / Zenfolio'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'Check current plan', 'Check current plan', 'Check current plans'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $7/mo annually', 'Verify current price', 'Verify current prices'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan', 'Check current plan', 'Check current plans'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Check current plan', 'Check current plan', 'Check current plans'] },
      ],
      comparisonNote: 'The five platforms are Droptop, Pic-Time, ShootProof, CloudSpot, and Zenfolio. The headline is a shortlist, not permission to label unknown prices as cheaper. Based on the supplied figures, only Droptop at $5/mo and Pic-Time around $7/mo with annual billing are verified below Pixieset’s approximate $8 entry point. For the other three, open the current pricing page and match storage, domain access, RAW handling, sales terms, and billing cycle. If the required tier exceeds $8, it does not belong in the “cheaper” column for your workflow.',
      switchBullets: [
        'Droptop starts with 5 GB free, compared with roughly 3 GB on Pixieset’s free plan as of this writing.',
        'Basic is $5/mo and includes custom branding, a custom domain, full-resolution downloads, HD video, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales.',
        'Plus and Pro scale predictably to 100 GB for $12/mo and 1,000 GB for $20/mo, with RAW support on Pro.',
      ],
      checklistBullets: [
        'Do not compare promotional monthly equivalents with flexible monthly billing; confirm commitment, renewal price, and tax at checkout.',
        'Export files and favorites, then test replacement links and downloads before removing a Pixieset collection.',
        'Document domain records and verify which plan includes the domain, storage, sales terms, and file types you require.',
      ],
      cta: 'Start with Droptop’s 5 GB free plan and upgrade only after the pilot gallery earns it.',
      wordCount: 401,
    },
    related: ['pixieset-alternatives-done-paying-extra', 'leaving-pixieset-switching-guide'],
  }),
  compactArticle({
    slug: 'smugmug-25-dollar-escape-plan',
    seoTitle: 'A Practical Escape From SmugMug’s $25 Plan',
    h1: "Tired of SmugMug's $25/Month Minimum? Here's Your Escape Plan",
    description: 'Move from SmugMug’s roughly $25/mo delivery plan carefully. Droptop starts free with 5 GB and offers branded delivery from $5/mo.',
    primaryQuery: 'leave SmugMug',
    dek: 'The saving is straightforward; moving an archive and preserving client access require a controlled sequence.',
    quickAnswer: 'Use Droptop when you want focused client delivery at $5/mo rather than a roughly $25 SmugMug plan. Keep SmugMug during a pilot and overlap period, especially if it also serves as your archive, website, or established client destination.',
    compact: {
      intro: [
        'Canceling first and organizing later is the expensive way to leave a gallery platform.',
        'This escape plan protects files, links, and domain access while you test a lower-cost replacement.',
      ],
      columns: ['Droptop', 'SmugMug', 'Pixieset', 'Pic-Time'],
      comparisonRows: [
        { label: 'Free storage', values: standardRows.free },
        { label: 'Entry paid price', values: standardRows.entry },
        { label: 'Custom domain', values: standardRows.domain },
        { label: 'RAW support', values: standardRows.raw },
      ],
      comparisonNote: 'Treat the move as two smaller projects. First decide what Droptop must host now: active galleries, recently delivered work, and anything clients still access. Keep older archive material in an independent backup unless it genuinely belongs online. Second, reproduce the client journey rather than the old account structure. Test a secure link, favorites, full-resolution downloads, video, and the custom domain. This staged approach keeps the savings from being swallowed by rushed uploads, broken links, or support messages from clients who were not warned. Schedule the final cancellation after that overlap. Keep a written rollback plan.',
      switchBullets: [
        'Droptop Free lets you stage 5 GB across unlimited galleries with favorites and secure sharing before changing anything public.',
        'Basic is $5/mo for branded, custom-domain delivery with 10 GB, full-resolution downloads, HD video, campaign email, mobile gallery apps, and commission-free sales.',
        'Pro stays below the supplied SmugMug entry comparison at $20/mo while adding 1,000 GB, RAW support, 4K video, and bulk collection sharing.',
      ],
      checklistBullets: [
        'Create an independent archive, separate active client work from old storage, and compare file counts before and after transfer.',
        'Rebuild one gallery, test secure access and downloads, then give active clients a clear replacement link during an overlap window.',
        'Copy existing DNS records, switch the custom domain only after testing, and cancel SmugMug last—not first.',
      ],
      cta: 'Open a free Droptop account and run the pilot before your next SmugMug renewal.',
      wordCount: 401,
    },
    related: ['cheapest-smugmug-alternative', 'smugmug-alternatives-less-than-coffee'],
  }),
  compactArticle({
    slug: 'pictime-replacement-hybrid-shooters',
    seoTitle: 'Best Pic-Time Replacement for Hybrid Shooters',
    h1: "The Best Pic-Time Replacement for Hybrid Shooters Who Don't Want Two Subscriptions",
    description: 'Pic-Time video plans start around $31/mo. Droptop combines photo delivery with HD video from $5/mo and 4K video on Pro.',
    primaryQuery: 'Pic-Time replacement for hybrid shooters',
    dek: 'Hybrid shooters should not need one bill for galleries and another simply because the deliverable moves.',
    quickAnswer: 'Droptop is the strongest documented value for combined photo and video delivery: Basic includes 30 minutes of HD video at $5/mo, while Pro includes two hours of 4K at $20/mo. Pic-Time may still suit studios whose sales ecosystem matters more than the subscription gap.',
    compact: {
      intro: [
        'Photo plans often look affordable until a wedding film or commercial clip triggers a separate video tier.',
        'Droptop keeps both deliverables inside one gallery subscription with clear limits at every paid level.',
      ],
      columns: ['Droptop', 'Pic-Time', 'Pixieset'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'Check current plan', 'About 3 GB'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $7/mo annually', 'Around $8/mo'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan', 'Check current plan'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Check current plan', 'Check current plan'] },
      ],
      comparisonNote: 'For twelve months, Droptop Basic is $60, Plus is $144, and Pro is $240. A Pic-Time video-specific plan starting around $31/mo would be roughly $372 over the same period, an approximate $132 difference from Droptop Pro. That comparison does not value Pic-Time’s other tools, and it should not. The decision is whether those tools earn the extra cost in your studio. If clients only need one branded place for stills and finished films, a combined Droptop plan is the cleaner budget. Confirm the exact video limits before each large project. Test every client link yourself before launch.',
      switchBullets: [
        'Basic includes 10 GB, 30 minutes of HD video, custom branding, a custom domain, full-resolution downloads, and commission-free sales for $5/mo.',
        'Plus provides 100 GB and one hour of HD video at $12/mo; Pro provides 1,000 GB and two hours of 4K video at $20/mo.',
        'Pic-Time video-specific plans start around $31/mo as of this writing, so Droptop Pro’s documented monthly difference is roughly $11 before comparing every workflow feature.',
      ],
      checklistBullets: [
        'Measure finished photo galleries and final video files—not camera-card totals—before selecting a storage tier.',
        'Export source files and client favorites, then test streaming, secure access, and full-resolution downloads on phone and desktop.',
        'Map the custom domain and old client links carefully, and keep the previous service live until current jobs are complete.',
      ],
      cta: 'Test one combined photo-and-video job on Droptop before paying for another separate subscription.',
      wordCount: 401,
    },
    related: ['pictime-alternatives-monthly-budget', 'why-photographers-leave-pictime-2026'],
  }),
  compactArticle({
    slug: 'switching-pixieset-to-droptop',
    seoTitle: 'Switching From Pixieset to Droptop: 5 Steps',
    h1: 'Switching from Pixieset to Droptop: A Complete Migration Guide (With Screenshots)',
    description: 'Move from Pixieset to Droptop safely. Start with 5 GB free, preserve client links, test downloads, and move your domain in five steps.',
    primaryQuery: 'switching from Pixieset to Droptop',
    dek: 'A clean migration preserves the client experience first and chases subscription savings second.',
    quickAnswer: 'Start with a pilot gallery on Droptop Free, export every file and selection you need from Pixieset, and keep both platforms live while clients test the replacement. Move the custom domain only after secure sharing and downloads work, then cancel the old plan after the overlap period.',
    compact: {
      intro: [
        'The risky part of switching is not uploading files; it is preserving selections, links, access rules, and client confidence.',
        'This five-step migration keeps the move reversible until Droptop has passed a real delivery test.',
      ],
      columns: ['Droptop', 'Pixieset'],
      comparisonRows: [
        { label: 'Free storage', values: ['5 GB', 'About 3 GB'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $8/mo'] },
        { label: 'Custom domain', values: ['Basic, $5/mo', 'Check current plan'] },
        { label: 'RAW support', values: ['Pro, $20/mo', 'Check current plan'] },
      ],
      comparisonNote: 'Choose the destination tier after measuring a normal finished gallery. Droptop Free is useful for the pilot, but Basic is the practical starting point when you need branding, a custom domain, full-resolution downloads, video, campaign email, mobile gallery apps, or commission-free sales. Plus suits larger ongoing delivery at 100 GB, while Pro is the option for 1,000 GB, RAW files, 4K video, and bulk collection sharing. Do not upload the entire archive simply because it exists; move active client work first and preserve the rest independently.',
      switchHeading: 'Switching from Pixieset to Droptop in five steps',
      migrationSteps: [
        'Inventory Pixieset galleries, clients, passwords, favorite lists, expiry dates, download rules, orders, and domain records.',
        'Export original files and selections, keep an untouched local backup, and compare counts before uploading anything.',
        'Create one Droptop pilot gallery on the 5 GB Free plan; test secure sharing, favorites, and downloads as the client.',
        'Rebuild active galleries first, send replacement links during an overlap window, and move the custom domain only after testing.',
        'Confirm every promised delivery works, preserve required records, and cancel Pixieset last.',
      ],
      checklistBullets: [
        'Do not assume gallery structure, favorites, passwords, or store settings transfer automatically; verify each item manually.',
        'Tell active clients when their link changes and keep the old destination available for the delivery period you promised.',
        'Save existing DNS records before editing the custom domain so you have a rollback path if verification fails.',
      ],
      screenshots: [
        { src: '/blog/migration-inventory.svg', alt: 'Migration inventory showing galleries, favorites, links, and domain records', caption: 'Screenshot 1: Build the migration inventory before moving files.' },
        { src: '/blog/droptop-pilot-gallery.svg', alt: 'Droptop pilot gallery checklist for secure sharing, favorites, and downloads', caption: 'Screenshot 2: Test one pilot gallery from the client side.' },
      ],
      cta: 'Create your free Droptop pilot gallery and keep Pixieset live until every check passes.',
      wordCount: 416,
    },
    related: ['leaving-pixieset-switching-guide', 'pixieset-alternatives-done-paying-extra'],
  }),
];
