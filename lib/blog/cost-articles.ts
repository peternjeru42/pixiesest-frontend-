import type { BlogArticle } from './content';

type CostInput = Pick<
  BlogArticle,
  'slug' | 'seoTitle' | 'h1' | 'description' | 'primaryQuery' | 'dek' | 'related' | 'cost'
>;

const publishedDate = '2026-12-13';

const hero = {
  src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1800&q=85',
  alt: 'Calculator and notebook used to compare photography software costs',
  caption: 'Annual totals reveal more than a monthly headline price.',
};

function costArticle(input: CostInput): BlogArticle {
  return {
    ...input,
    audience: 'Photographers and videographers auditing gallery software costs',
    intent: 'Compare annual delivery costs using supplied pricing and storage facts',
    quickAnswer: '',
    hero,
    picks: [],
    criteria: [],
    workflow: [],
    faqs: [],
    imagePlan: [],
    score: { research: 19, usefulness: 20, accuracy: 20, seo: 18, editorial: 18 },
    category: 'Cost breakdowns',
    publishedDate,
    modifiedDate: publishedDate,
  };
}

const standardComparison = [
  { label: 'Free storage', values: ['5 GB', 'About 3 GB', 'Check current plan', 'Check current plan'] as [string, string, string, string] },
  { label: 'Entry paid price', values: ['$5/mo', 'Around $8/mo', 'Around $7/mo annually', 'Around $25/mo'] as [string, string, string, string] },
  { label: 'Annual cost of entry plan', values: ['$60/year', 'About $96/year', 'About $84/year', 'About $300/year'] as [string, string, string, string] },
  { label: 'Price per GB at entry tier', values: ['$0.50/GB monthly', 'Not calculable from supplied facts', 'Not calculable from supplied facts', 'Not calculable from supplied facts'] as [string, string, string, string] },
];

export const costArticles: BlogArticle[] = [
  costArticle({
    slug: 'true-cost-of-pixieset-free-plan',
    seoTitle: 'The True Cost of Pixieset’s Free Plan',
    h1: "The True Cost of Pixieset: What They Don't Tell You About the Free Plan",
    description: 'Pixieset offers about 3 GB free, but paid plans start around $8/mo. Compare the $96 annual step with Droptop at $5/mo.',
    primaryQuery: 'true cost of Pixieset',
    dek: 'Free storage is useful until the first upgrade turns a temporary limit into a recurring annual expense.',
    cost: {
      intro: [
        'Pixieset’s free plan typically offers about 3 GB, while its first paid plan starts around $8/mo as of this writing.',
        'That upgrade is not eight dollars once; it is roughly $96 every year, so the useful question is what triggers it and what the same budget buys elsewhere.',
      ],
      math: [
        'Pixieset at about $8/mo × 12 months = roughly $96/year. Droptop Basic at $5/mo × 12 = $60/year, a difference of about $36 annually. Droptop Free also starts with 5 GB instead of Pixieset’s roughly 3 GB, giving a photographer about 2 GB more room before any paid decision.',
        'Over three years, the entry-price comparison becomes roughly $288 for Pixieset versus $180 for Droptop Basic, an approximate $108 difference if prices and needs stay unchanged. That is not a forecast; it shows why even a three-dollar monthly gap deserves an annual review.',
      ],
      payingBullets: [
        'The first cost driver is capacity: a growing wedding, event, or portrait catalog can outgrow a small free allowance even when the galleries themselves remain simple.',
        'The second is presentation. Photographers often upgrade for a professional domain, branding, or delivery controls rather than storage alone; confirm which current Pixieset tier contains each requirement.',
        'The third is inertia. Once clients have saved links and a workflow feels familiar, a modest monthly charge can renew for years without a fresh comparison.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop Free provides 5 GB, unlimited galleries, client favorites, and secure sharing for $0/mo. At $5/mo, Basic adds 10 GB, 30 minutes of HD video, custom branding, a custom domain, full-resolution downloads, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales.',
        'The argument is not that every platform is identical; it is that the annual cost should match the delivery work clients actually use.',
      ],
      cta: 'Test Droptop with 5 GB free before turning a storage warning into another annual subscription.',
      wordCount: 410,
    },
    related: ['free-gallery-storage-compared', 'photo-delivery-cost-by-storage'],
  }),
  costArticle({
    slug: 'pictime-pricing-42-dollar-tier',
    seoTitle: 'Pic-Time Pricing: What the $42 Tier Costs',
    h1: "Pic-Time Pricing Explained: Why You're Paying $42/Month for Features You Don't Need",
    description: 'Pic-Time Advanced is around $42/mo as of this writing. Compare roughly $504/year with Droptop Pro at $20/mo.',
    primaryQuery: 'Pic-Time pricing explained',
    dek: 'A higher tier is valuable when its features make money; otherwise, the annual total deserves a harder look.',
    cost: {
      intro: [
        'Pic-Time’s Advanced tier is around $42/mo as of this writing, which turns a manageable-looking monthly number into roughly $504/year.',
        'That can be reasonable for a studio using the wider ecosystem, but expensive for a photographer who mainly delivers finished files.',
      ],
      math: [
        'The arithmetic is direct: about $42 × 12 = roughly $504/year. Pic-Time Professional at around $21/mo is about $252/year, and its entry plan at roughly $7/mo with annual billing is about $84/year. Droptop Pro is $20/mo × 12 = $240/year, while Basic is $60/year.',
        'The Advanced-to-Pro comparison is roughly $504 − $240 = $264 each year. If one Advanced-only workflow saves more than $264 in staff time or produces that much profit, the tier can pay for itself. If not, the extra spend is capacity or functionality sitting unused. That threshold should be documented.',
      ],
      payingBullets: [
        'Higher tiers commonly matter when a studio needs more capacity or advanced ecosystem tools. Use the current Pic-Time feature table to identify which Advanced feature actually affects revenue or saves staff time.',
        'Video is another cost driver: Pic-Time video-specific plans start around $31/mo as of this writing, so hybrid shooters should compare the complete photo-and-video total.',
        'Annual billing can reduce the displayed monthly equivalent, but it also changes cash flow and commitment. Compare checkout totals, not only the headline rate.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'At the same $504 annual spend, a photographer could cover more than two years of Droptop Pro at current pricing. Pro provides 1,000 GB, two hours of 4K video, 5,000 campaign emails monthly, bulk collection sharing, and RAW photo support for $240/year.',
        'If those documented delivery features cover the job, the remaining $264 is budget that does not need to stay inside gallery software.',
      ],
      cta: 'Compare your last quarter of actual usage with Droptop’s plans before the next Pic-Time renewal.',
      wordCount: 401,
    },
    related: ['subscription-fatigue-photographers', 'five-dollar-gallery-experiment'],
  }),
  costArticle({
    slug: 'smugmug-pricing-math',
    seoTitle: 'SmugMug Pricing: The $25 and $45 Math',
    h1: "SmugMug's Pricing Is a Trap. Here's the Math.",
    description: 'SmugMug delivery is around $25/mo and Pro around $45/mo as of this writing. Compare $300–$540 yearly with Droptop from $5/mo.',
    primaryQuery: 'SmugMug pricing math',
    dek: 'The issue is not deception; it is a pricing structure that may not fit a delivery-focused photography business.',
    cost: {
      intro: [
        'A SmugMug basic delivery plan at roughly $25/mo becomes about $300/year, while a Pro tier around $45/mo becomes approximately $540/year as of this writing.',
        'Those totals can fit a studio using the broader platform, but they are difficult to ignore when the main task is sending galleries.',
      ],
      math: [
        'Basic delivery: about $25 × 12 = roughly $300/year. Pro: about $45 × 12 = roughly $540/year. Droptop Basic is $5 × 12 = $60/year, and Droptop Pro is $20 × 12 = $240/year. The annual gap is therefore about $240 at the lower comparison and about $300 at the Pro comparison.',
        'Put differently, one year at the approximate SmugMug Pro price equals nine years of Droptop Basic at current pricing, or more than two years of Droptop Pro. That comparison is intentionally narrow: it measures subscription outlay, not the value of SmugMug functions a particular studio may use. Use the current renewal price.',
      ],
      payingBullets: [
        'Part of the price may support SmugMug’s established ecosystem and a wider role than delivery. That value is real only when the studio actively uses it.',
        'RAW storage is typically a paid add-on, so a RAW-heavy photographer should add the current add-on cost before comparing totals.',
        'Archive size can justify a different plan than active client delivery. Separate those jobs before paying one platform to solve both.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop Pro costs $240/year and includes 1,000 GB, RAW support, two hours of 4K video, 5,000 campaign emails monthly, and bulk collection sharing. Basic costs $60/year for 10 GB, HD video, branding, a custom domain, full-resolution downloads, mobile gallery apps, and commission-free sales.',
        'The lower price wins only when that focused feature set covers the workflow; test with a completed project before moving an archive.',
      ],
      cta: 'Run one real delivery through Droptop Free before accepting another roughly $300–$540 annual gallery bill.',
      wordCount: 400,
    },
    related: ['hidden-cost-unlimited-gallery-plans', 'smugmug-basic-plan-business-math'],
  }),
  costArticle({
    slug: 'photo-delivery-cost-by-storage',
    seoTitle: 'Photo Delivery Cost by Storage Size',
    h1: 'How Much Should Photo Delivery Actually Cost? (A Breakdown by Storage Size)',
    description: 'Compare delivery costs from 5 GB free to 1TB for $20/mo. See Droptop’s storage math against typical competitor entry prices.',
    primaryQuery: 'photo delivery cost by storage size',
    dek: 'Storage requirements vary; the useful benchmark is the smallest plan that handles finished client deliverables.',
    cost: {
      intro: [
        'A 10 GB photographer and a 1,000 GB studio should not expect the same delivery bill.',
        'Droptop’s current tiers make the storage curve visible: $0 for 5 GB, $5/mo for 10 GB, $12/mo for 100 GB, and $20/mo for 1,000 GB.',
      ],
      math: [
        'At 10 GB, Basic costs $5 ÷ 10 = $0.50 per GB monthly. At 100 GB, Plus costs $12 ÷ 100 = $0.12 per GB. At 1,000 GB, Pro costs $20 ÷ 1,000 = $0.02 per GB. Annual totals are $60, $144, and $240 respectively, while Free remains $0 for 5 GB.',
        'Moving from Basic to Plus adds $7 monthly for 90 GB more capacity; moving from Plus to Pro adds $8 for another 900 GB. The marginal storage price falls as the plan grows, but the cheapest tier remains the one that fits actual delivered files without avoidable headroom.',
      ],
      payingBullets: [
        'Finished JPEG galleries often need far less space than camera cards or working catalogs. Measure exported deliverables instead of pricing from total capture volume.',
        'Video changes capacity and plan fit quickly. Droptop includes 30 minutes of HD on Basic, one hour of HD on Plus, and two hours of 4K on Pro.',
        'RAW support belongs in a different calculation. Droptop includes it on Pro; SmugMug typically sells RAW storage as an add-on.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'A light-volume photographer can begin with 5 GB free, unlimited galleries, favorites, and secure sharing. A working studio can move from 10 GB to 100 GB and then 1,000 GB without crossing $20/mo at current Droptop pricing.',
        'Choose by measured delivery volume, then check branding, domains, downloads, campaign email, sales, and video before treating storage as the entire decision.',
      ],
      cta: 'Measure one finished gallery, then match it to Droptop’s 5 GB, 10 GB, 100 GB, or 1,000 GB tier.',
      wordCount: 406,
    },
    related: ['price-per-gb-gallery-platforms', 'true-cost-of-pixieset-free-plan'],
  }),
  costArticle({
    slug: 'subscription-fatigue-photographers',
    seoTitle: 'Photography Software Subscription Fatigue',
    h1: 'The Subscription Fatigue Problem: Why Photographers Are Downsizing Their Software Stack',
    description: 'Droptop combines client delivery from $5/mo with video, branding, downloads, and sales tools that can reduce overlapping subscriptions.',
    primaryQuery: 'photography software subscription fatigue',
    dek: 'The problem is rarely one expensive app; it is six reasonable apps renewing quietly at the same time.',
    cost: {
      intro: [
        'A $30 gallery, $20 utility, and $15 marketing tool already total $65/mo—or $780/year—before editing, accounting, and backup software.',
        'Downsizing starts by finding overlapping jobs and paying once for the workflow clients actually see.',
      ],
      math: [
        'A hypothetical $65 monthly stack costs $65 × 12 = $780/year. Replacing only a $30 gallery subscription with Droptop Basic at $5/mo reduces that stack to $40/mo, or $480/year, for a potential $300 annual difference. The exact saving depends on which documented Droptop features replace tools you currently pay for.',
        'A second example shows the consolidation effect. If a separate gallery costs $30, an email tool costs $15, and a mobile-delivery tool costs $10, the group totals $55/mo or $660/year. Droptop Basic includes 100 campaign emails monthly and unlimited mobile gallery apps for $60/year, but it replaces those bills only if the included limits and workflow are sufficient. Remove tools only after testing.',
      ],
      payingBullets: [
        'Separate essential production software from client-facing delivery. Editing, backup, gallery hosting, email, and sales may overlap, but they are not interchangeable.',
        'Count active use, not feature availability. A sophisticated automation or ecosystem is valuable when it saves hours or earns revenue; otherwise, it is shelf space on an invoice.',
        'Review annual commitments and renewal dates together. Small subscriptions are harder to evaluate when they renew in different months.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop Basic bundles 10 GB, HD video, custom branding, a custom domain, full-resolution downloads, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales for $60/year. Plus raises storage and email capacity for $144/year; Pro reaches 1,000 GB for $240/year.',
        'It will not replace every studio tool, but it can consolidate several delivery tasks into one predictable line item.',
      ],
      cta: 'Audit the last 90 days of software use, then test whether Droptop can remove one overlapping subscription.',
      wordCount: 401,
    },
    related: ['pictime-pricing-42-dollar-tier', 'five-dollar-gallery-experiment'],
  }),
  costArticle({
    slug: 'free-gallery-storage-compared',
    seoTitle: 'Free Photo Galleries: 3 GB vs 5 GB',
    h1: "Free Photo Galleries Compared: Pixieset's 3GB vs. Pic-Time's Limits vs. Droptop's 5GB",
    description: 'Droptop offers 5 GB free while Pixieset typically offers about 3 GB. Compare free storage and the paid step from $5/mo.',
    primaryQuery: 'free photo galleries compared',
    dek: 'A free plan is useful only when its storage and workflow let you test a representative client project.',
    cost: {
      intro: [
        'Droptop currently includes 5 GB free, while Pixieset typically includes about 3 GB as of this writing.',
        'Pic-Time’s free storage limit is not supplied here, so the honest comparison marks it for verification instead of filling the gap with an outdated number.',
      ],
      math: [
        'Droptop provides about 2 GB more free capacity than Pixieset: 5 GB − 3 GB = roughly 2 GB. When a paid plan is needed, Droptop Basic is $5 × 12 = $60/year, Pixieset’s approximate $8 entry is about $96/year, and Pic-Time’s roughly $7 annual-billing rate is about $84/year.',
        'The free-capacity difference is roughly 67% relative to a 3 GB baseline: 2 GB ÷ 3 GB ≈ 0.67. That percentage does not predict gallery count because file sizes vary, but it gives a concrete measure of the extra testing room. For Pic-Time and SmugMug, no approved free-storage number is available in this brief, so a numerical comparison would be guesswork. Verify current plans and billing terms directly.',
      ],
      payingBullets: [
        'Free capacity determines whether you can test a normal gallery instead of a carefully reduced demo. File size and video make that threshold personal.',
        'Gallery count matters too. Droptop Free includes unlimited galleries along with client favorites and secure sharing.',
        'The upgrade trigger is often professional presentation rather than storage. Droptop adds branding and a custom domain on Basic at $5/mo.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop’s 5 GB Free plan is designed as a usable starting point: unlimited galleries, client favorites, and secure gallery sharing are included at $0/mo. Basic adds the paid delivery stack without jumping beyond $60/year.',
        'For Pic-Time and SmugMug, check current free-plan availability and limits directly; those facts were not supplied for this comparison.',
      ],
      cta: 'Upload a representative project to Droptop’s 5 GB free plan and measure the fit with real files.',
      wordCount: 400,
    },
    related: ['true-cost-of-pixieset-free-plan', 'photo-delivery-cost-by-storage'],
  }),
  costArticle({
    slug: 'hidden-cost-unlimited-gallery-plans',
    seoTitle: 'The Hidden Cost of Unlimited Gallery Plans',
    h1: "The Hidden Cost of 'Unlimited' Plans: What SmugMug and Pixieset Don't Want You to Calculate",
    description: 'Before choosing “unlimited,” compare current annual costs with Droptop’s 1TB for $20/mo and measure the storage you actually use.',
    primaryQuery: 'hidden cost of unlimited photo storage',
    dek: 'Unlimited sounds simple, but value depends on annual price, file rules, add-ons, and the capacity your studio actually consumes.',
    cost: {
      intro: [
        'If a photographer stores 120 GB on a plan marketed around much larger capacity, the unused allowance has no cash value.',
        'The useful calculation is annual cost divided by real usage, with file-type rules and add-ons included.',
      ],
      math: [
        'Suppose a roughly $25/mo plan costs about $300/year and the studio uses 120 GB: $300 ÷ 120 = $2.50 per used GB annually. Droptop Pro at $240/year for 1,000 GB equals $0.24 per available GB annually. This is an illustration, not a claim about an unspecified competitor tier’s included capacity.',
        'Usage changes the apparent economics. If that same $300 plan holds only 60 GB, the annual cost per used GB becomes $5. If it holds 300 GB, the figure falls to $1. The subscription did not change; the value did. Measure current online files before treating unlimited capacity as automatically economical.',
      ],
      payingBullets: [
        '“Unlimited” should be checked for eligible file types, account rules, retrieval expectations, and whether video or RAW storage is handled separately.',
        'SmugMug RAW storage is typically a paid add-on, so the word applied elsewhere in a plan does not remove that extra cost.',
        'Pixieset’s paid plans start around $8/mo as of this writing, but no unlimited-tier price is supplied here; check the current tier before calculating.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop does not need an unlimited claim to make its capacity math clear. Plus is 100 GB for $12/mo, and Pro is 1,000 GB for $20/mo with RAW support, two hours of 4K video, bulk collection sharing, and 5,000 campaign emails monthly.',
        'If 1,000 GB covers the measured workload, a defined ceiling can be easier to budget than a broader promise with separate add-ons.',
      ],
      cta: 'Calculate your real online storage use, then compare it with Droptop’s 100 GB and 1,000 GB plans.',
      wordCount: 406,
    },
    related: ['smugmug-pricing-math', 'price-per-gb-gallery-platforms'],
  }),
  costArticle({
    slug: 'price-per-gb-gallery-platforms',
    seoTitle: 'Gallery Platform Price Per GB Compared',
    h1: 'Price Per GB: The Only Metric That Matters When Choosing a Gallery Platform',
    description: 'Droptop costs $0.50/GB on Basic, $0.12/GB on Plus, and $0.02/GB on Pro. Compare storage value before subscribing.',
    primaryQuery: 'gallery platform price per GB',
    dek: 'Price per gigabyte is not literally the only metric, but it is the cleanest starting point for capacity-heavy delivery.',
    cost: {
      intro: [
        'Droptop Basic works out to $0.50 per GB monthly, while Pro drops to $0.02 per GB at current pricing.',
        'That fifty-to-two-cent range shows why comparing monthly prices without storage can produce the wrong conclusion.',
      ],
      math: [
        'Basic: $5 ÷ 10 GB = $0.50/GB monthly. Plus: $12 ÷ 100 GB = $0.12/GB. Pro: $20 ÷ 1,000 GB = $0.02/GB. On an annual basis, $60 ÷ 10 = $6 per available GB, $144 ÷ 100 = $1.44, and $240 ÷ 1,000 = $0.24.',
        'The step from Basic to Plus cuts the monthly rate per GB by $0.38, or 76%. The step from Plus to Pro cuts it by another $0.10, or about 83%. Those percentages explain why high-volume studios should compare capacity-normalized prices, while low-volume photographers should avoid upgrading merely to obtain an attractive ratio they will not use.',
      ],
      payingBullets: [
        'Storage value improves sharply at higher Droptop tiers, but paying for unused capacity can still be wasteful. Measure normal delivered files first.',
        'Price per GB ignores branding, domains, downloads, video, sales terms, and workflow. Use it to remove poor capacity matches, not to make the final decision alone.',
        'Competitor ratios require both price and included storage from the same tier. The supplied facts do not provide paid entry storage for Pixieset, Pic-Time, or SmugMug, so their ratios cannot be calculated responsibly here.',
      ],
      comparisonRows: standardComparison.map(row => row.label === 'Price per GB at entry tier' ? { ...row, label: 'Cost per GB at entry tier' } : row),
      alternative: [
        'Droptop makes every available ratio calculable: Free is 5 GB for $0, Basic is 10 GB for $5/mo, Plus is 100 GB for $12/mo, and Pro is 1,000 GB for $20/mo. The paid rate falls as storage rises.',
        'After capacity clears the test, compare the documented delivery features on the tier you would actually buy.',
      ],
      cta: 'Divide your current monthly bill by included storage, then compare the result with Droptop’s published tiers.',
      wordCount: 400,
    },
    related: ['photo-delivery-cost-by-storage', 'hidden-cost-unlimited-gallery-plans'],
  }),
  costArticle({
    slug: 'smugmug-basic-plan-business-math',
    seoTitle: 'Why SmugMug’s $25 Plan Can Hurt Your Margin',
    h1: "Why Paying $25/Month for SmugMug's Basic Plan Is a Business Mistake",
    description: 'SmugMug delivery costs around $25/mo as of this writing. Compare roughly $300/year with Droptop Basic at $60/year.',
    primaryQuery: 'SmugMug $25 plan alternative',
    dek: 'A $25 plan is not automatically a mistake; paying it without measuring the value is.',
    cost: {
      intro: [
        'At roughly $25/mo, SmugMug’s basic delivery plan costs about $300/year as of this writing.',
        'For a small studio, that fixed expense must be recovered through bookings or saved labor before it deserves a permanent place in the margin.',
      ],
      math: [
        'SmugMug comparison: about $25 × 12 = roughly $300/year. Droptop Basic: $5 × 12 = $60/year. The approximate difference is $240 annually, or $20 each month. Droptop Pro is $20 × 12 = $240/year, still about $60 below the supplied SmugMug basic-plan comparison before a typical RAW add-on.',
        'Translate the difference into studio work. At a $200 contribution margin per portrait session, the $240 annual gap requires more than one additional session to recover. At a $40 margin on a smaller job, it requires six. If SmugMug’s broader tools generate that work or save equivalent labor, the price may be justified; if the account mainly delivers files, the expense reduces profit without a measured return. Every annual invoice should earn its place in the stack.',
      ],
      payingBullets: [
        'An established ecosystem can justify the higher cost when it replaces other paid tools or saves meaningful administrative time.',
        'A large archive may also change the decision, but active client delivery and permanent storage should be priced as separate business jobs.',
        'RAW users need the complete current total because SmugMug RAW storage is typically sold as a paid add-on.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop Basic covers focused professional delivery with 10 GB, HD video, custom branding, a custom domain, full-resolution downloads, campaign email, mobile gallery apps, and commission-free sales. Pro adds 1,000 GB, RAW support, 4K video, and bulk collection sharing.',
        'If those features cover the studio’s actual work, retaining the approximate $240 difference is a business decision, not corner-cutting.',
      ],
      cta: 'Test Droptop Free with one completed gallery before paying the next roughly $25 SmugMug bill.',
      wordCount: 401,
    },
    related: ['smugmug-pricing-math', 'five-dollar-gallery-experiment'],
  }),
  costArticle({
    slug: 'five-dollar-gallery-experiment',
    seoTitle: 'The $5 Gallery Experiment: Can Droptop Replace It?',
    h1: 'The $5/Month Gallery Experiment: Can Droptop Replace Your $30 Subscription?',
    description: 'Test whether Droptop Basic at $5/mo can replace a $30 gallery subscription using five client-delivery checkpoints.',
    primaryQuery: '$5 client gallery experiment',
    dek: 'Do not switch because a landing page looks cheaper; run the same completed job through both platforms and score the result.',
    cost: {
      intro: [
        'A $30 monthly gallery costs $360/year, while Droptop Basic costs $5/mo, or $60/year.',
        'The potential $300 difference matters only if a structured client test proves that the lower-cost plan handles the work.',
      ],
      math: [
        'Current test budget: $30 × 12 = $360/year. Droptop Basic: $5 × 12 = $60/year. Potential difference: $360 − $60 = $300/year. Run both platforms during one overlap month, making the experiment cost explicit instead of risking an immediate migration.',
      ],
      checkpoints: [
        { label: 'Gallery delivery', verdict: 'Pass if the secure link opens cleanly on phone and desktop and the project remains easy to navigate.' },
        { label: 'Client favorites', verdict: 'Pass if a client can make selections and you can use those selections in the delivery workflow.' },
        { label: 'Custom domain', verdict: 'Pass on Basic when the domain resolves correctly after you document and update DNS records.' },
        { label: 'Full-resolution downloads', verdict: 'Pass if the downloaded files match the promised resolution and expected file count.' },
        { label: 'Video', verdict: 'Pass if the project fits Basic’s 30 minutes of HD; test Plus for one hour of HD or Pro for two hours of 4K.' },
      ],
      payingBullets: [
        'The old subscription may contain ecosystem features the test does not cover. List anything that creates revenue or saves time before declaring it replaceable.',
        'Migration labor is a one-time cost. Track the hours required to upload, rebuild links, communicate with clients, and change the domain.',
        'Keep an independent backup throughout the test; a delivery gallery should not be the only copy of client work.',
      ],
      comparisonRows: standardComparison,
      alternative: [
        'Droptop Basic includes 10 GB, 30 minutes of HD video, branding, a custom domain, full-resolution downloads, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales. The one-line verdict: it can replace the $30 subscription when all five checkpoints pass and no omitted feature is business-critical.',
      ],
      cta: 'Start the $5 gallery experiment with Droptop Free, then upgrade the pilot only when it passes.',
      wordCount: 402,
    },
    related: ['subscription-fatigue-photographers', 'pictime-pricing-42-dollar-tier'],
  }),
];
