import type { BlogArticle } from './content';

type FeatureInput = Pick<
  BlogArticle,
  'slug' | 'seoTitle' | 'h1' | 'description' | 'primaryQuery' | 'dek' | 'related' | 'feature'
>;

const publishedDate = '2026-12-14';

const hero = {
  src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=85',
  alt: 'Photographer comparing client gallery features on a laptop',
  caption: 'A useful gallery plan is defined by the delivery features a studio actually uses.',
};

function featureArticle(input: FeatureInput): BlogArticle {
  return {
    ...input,
    audience: 'Photographers and videographers comparing client gallery features',
    intent: 'Compare a specific delivery feature using documented plan details',
    quickAnswer: '',
    hero,
    picks: [],
    criteria: [],
    workflow: [],
    faqs: [],
    imagePlan: [],
    score: { research: 19, usefulness: 20, accuracy: 20, seo: 18, editorial: 18 },
    category: 'Feature comparisons',
    publishedDate,
    modifiedDate: publishedDate,
  };
}

const galleryColumns = ['Droptop', 'Pixieset', 'Pic-Time', 'SmugMug'];

export const featureArticles: BlogArticle[] = [
  featureArticle({
    slug: 'custom-domains-photo-galleries',
    seoTitle: 'Custom Domains for Photo Galleries: Cost Guide',
    h1: 'Custom Domains on Photo Galleries: Why Are Competitors Charging $20+ for This?',
    description: 'Get a custom gallery domain with Droptop Basic at $5/mo. See what to verify before paying more for a branded client URL.',
    primaryQuery: 'custom domain photo gallery',
    dek: 'A branded gallery address should not force a photographer into a large software bundle.',
    feature: {
      intro: [
        'A custom domain turns a generic gallery link into a client-facing address that belongs to your brand. The headline asks why this can require a $20-plus plan elsewhere, but the supplied competitor facts do not identify their domain gates, so this comparison separates documented pricing from questions you must verify.',
        'Droptop documents custom-domain access on Basic at $5/mo. That makes the real buying decision simple: confirm whether a competing plan includes the domain, then compare the complete annual cost of the required tier.',
      ],
      quickAnswer: [
        'Choose Droptop Basic when you want a custom domain, custom branding, full-resolution downloads, and 10 GB without buying a broad studio suite. Stay with another platform when its wider ecosystem is central to your workflow and its current domain rules justify the total price.',
        'Do not compare a $5 feature with an assumed competitor tier. Check the competitor checkout page, billing term, DNS instructions, and renewal price first.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'Entry paid price', values: ['$5/mo', 'Around $8/mo', 'Around $7/mo billed annually', 'Around $25/mo'] },
        { label: 'Custom domain', values: ['Included on Basic', 'Check current qualifying plan', 'Check current qualifying plan', 'Check current qualifying plan'] },
        { label: 'Annual entry cost', values: ['$60/year', 'About $96/year', 'About $84/year', 'About $300/year'] },
        { label: 'Storage fact supplied', values: ['10 GB on Basic', 'About 3 GB free', 'Not supplied', 'Not supplied'] },
      ],
      whyBullets: [
        'Brand continuity matters. A gallery subdomain can match the address printed on proposals, invoices, and social profiles, so clients are not asked to trust an unfamiliar host name.',
        'Plan gating matters more than the feature itself. Around $8/mo is about $96/year, around $7/mo is about $84/year, and around $25/mo is about $300/year; the qualifying domain tier may be different, so verify it.',
        'Basic covers more than DNS. Droptop also includes custom branding, full-resolution downloads, 30 minutes of HD video, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales.',
      ],
      alternative: [
        'Droptop Basic costs $5/mo, or $60 across twelve months, and includes a custom domain with 10 GB. The Free plan remains available at $0 with 5 GB, unlimited galleries, client favorites, and secure sharing while you test the client experience.',
        'The savings argument only holds if the domain works reliably. Confirm the required DNS record, SSL activation, root-versus-subdomain support, and what happens to existing gallery links before changing providers.',
      ],
      checklistBullets: [
        'Inventory every live gallery URL and decide which links must keep working during the DNS change.',
        'Document the current DNS records, lower the TTL if appropriate, and keep a rollback copy until the new domain is verified.',
        'Test the branded address, HTTPS certificate, downloads, favorites, and mobile view in a signed-out browser.',
      ],
      cta: 'Put your gallery on your own domain with Droptop Basic for $5/mo.',
      wordCount: 457,
    },
    related: ['mobile-gallery-apps-compared', 'client-favorites-selection-tools'],
  }),
  featureArticle({
    slug: 'raw-photo-delivery-compared',
    seoTitle: 'RAW Photo Delivery: SmugMug vs. Droptop',
    h1: "RAW Photo Delivery Compared: SmugMug's Add-On vs. Droptop's Pro Plan",
    description: 'Droptop Pro includes RAW support and 1TB for $20/mo. Compare that with SmugMug plans and its separately paid RAW add-on.',
    primaryQuery: 'RAW photo delivery comparison',
    dek: 'RAW delivery is a storage decision, a client-access decision, and a pricing decision at the same time.',
    feature: {
      intro: [
        'RAW files are large, slow to move, and often delivered only to commercial clients or collaborators. That makes a paid add-on easy to accept without calculating the complete storage bill.',
        'Droptop includes RAW photo support on Pro at $20/mo with 1,000 GB. SmugMug offers RAW storage as a paid add-on, while its delivery plan is around $25/mo and its Pro tier around $45/mo as of this writing; check the current add-on price before deciding.',
      ],
      quickAnswer: [
        'Choose Droptop Pro when you need a documented 1,000 GB plan that combines RAW support with gallery delivery, 4K video, campaigns, and bulk sharing. Choose SmugMug when its established ecosystem or other plan capabilities are worth the base plan plus the current RAW add-on.',
        'For occasional RAW handoff, price the full year and expected archive size. Do not compare Droptop Pro only with the add-on price; compare it with the required SmugMug plan and add-on together.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'RAW support', values: ['Included on Pro', 'Check current plan', 'Check current plan', 'Paid add-on'] },
        { label: 'Relevant documented price', values: ['$20/mo Pro', 'Around $8/mo entry', 'Around $7/mo entry annually', 'Around $25/mo delivery; Pro around $45/mo'] },
        { label: 'Storage', values: ['1,000 GB on Pro', 'About 3 GB free', 'Not supplied', 'RAW allowance depends on add-on'] },
        { label: 'Video at compared tier', values: ['2 hours of 4K', 'Check current plan', 'Video plans start around $31/mo', 'Check current plan'] },
      ],
      whyBullets: [
        'Capacity changes the economics. A 1,000 GB plan can hold far more working files than a small gallery tier, but only if you manage retention and do not treat delivery storage as your sole backup.',
        'File access needs a policy. Decide whether clients receive RAW originals, edited exports, or both, and set expectations about color, licensing, file size, and support before sending a link.',
        'Bundled delivery can reduce tool overlap. Droptop Pro also includes bulk share collections, 5,000 campaign emails monthly, and two hours of 4K video for the same $20/mo.',
      ],
      alternative: [
        'Droptop Pro is $20 × 12 = $240/year. SmugMug at around $25/mo is about $300/year before the separately paid RAW add-on; the around-$45 Pro tier is about $540/year before any add-on, at the time of writing.',
        'Those figures do not make the products identical. They establish the threshold: SmugMug’s extra ecosystem must return at least the added subscription cost for your studio.',
      ],
      checklistBullets: [
        'Upload a representative RAW set and confirm accepted formats, file-size behavior, client access, and download speed.',
        'Calculate active RAW volume, annual growth, and retention dates before choosing capacity.',
        'Keep an independent archive and confirm how files can be exported before canceling any platform.',
      ],
      cta: 'Compare RAW delivery with Droptop Pro: 1TB for $20/mo.',
      wordCount: 452,
    },
    related: ['bulk-sharing-collection-management', 'video-delivery-pictime-vs-droptop'],
  }),
  featureArticle({
    slug: 'video-delivery-pictime-vs-droptop',
    seoTitle: 'Video Delivery: Pic-Time vs. Droptop',
    h1: "Video Delivery for Photographers: Pic-Time's $31/Month Plan vs. Droptop's $5 Basic",
    description: 'Compare Pic-Time video plans from around $31/mo with Droptop Basic at $5/mo for 30 minutes of HD video delivery.',
    primaryQuery: 'video delivery for photographers',
    dek: 'Hybrid shooters should compare the video allowance they need, not the biggest plan a pricing page can sell.',
    feature: {
      intro: [
        'A photographer who adds highlight films should not automatically need a second expensive delivery subscription. Pic-Time video-specific plans start around $31/mo as of this writing, while Droptop Basic includes 30 minutes of HD video at $5/mo.',
        'The plans are not interchangeable, so the useful comparison is allowance, resolution, storage, and annual cost against the kind of work you actually deliver.',
      ],
      quickAnswer: [
        'Choose Droptop Basic for occasional HD clips alongside photo galleries; move to Plus for one hour of HD or Pro for two hours of 4K. Choose Pic-Time when its current video workflow and broader ecosystem justify a starting price around $31/mo.',
        'The price gap is meaningful: $5 × 12 = $60/year, while about $31 × 12 = roughly $372/year, a difference near $312 before taxes or promotions.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'Documented video entry', values: ['30 min HD on Basic', 'Check current plan', 'Video-specific plans from around $31/mo', 'Check current plan'] },
        { label: 'Compared monthly price', values: ['$5/mo', 'Around $8/mo entry', 'Around $31/mo video entry', 'Around $25/mo delivery'] },
        { label: 'Higher Droptop options', values: ['1 hr HD at $12; 2 hrs 4K at $20', 'Not applicable', 'Check current tiers', 'Not applicable'] },
        { label: 'Photo storage', values: ['10 GB on Basic', 'About 3 GB free', 'Not supplied', 'Not supplied'] },
      ],
      whyBullets: [
        'Resolution should follow the deliverable. Short behind-the-scenes clips and social edits may fit 30 minutes of HD; longer wedding films or 4K work need a higher allowance.',
        'Annual totals expose tool overlap. A separate video plan can be reasonable for video-first studios, but expensive when most jobs are still-photo galleries with one short film.',
        'Droptop keeps the upgrade ladder explicit: Basic is $5 with 30 minutes HD, Plus is $12 with one hour HD, and Pro is $20 with two hours 4K.',
      ],
      alternative: [
        'Basic also includes 10 GB, a custom domain, custom branding, full-resolution downloads, 100 campaign emails monthly, unlimited mobile gallery apps, and commission-free sales. That gives hybrid photographers one delivery layer for documented photo and video needs.',
        'If 30 minutes is insufficient, compare Plus at $144/year or Pro at $240/year with the current Pic-Time video checkout total. Confirm upload limits and playback behavior before migrating.',
      ],
      checklistBullets: [
        'Upload a real final film and test processing time, playback on mobile, sound, resolution, and client downloads.',
        'Measure minutes delivered per active project, not the duration stored across an entire archive.',
        'Confirm whether existing client links and domain settings can overlap during the switch.',
      ],
      cta: 'Test photo and HD video delivery on Droptop Basic for $5/mo.',
      wordCount: 418,
    },
    related: ['raw-photo-delivery-compared', 'mobile-gallery-apps-compared'],
  }),
  featureArticle({
    slug: 'client-favorites-selection-tools',
    seoTitle: 'Client Favorites and Selection Tools Compared',
    h1: 'Client Favorites and Selection Tools: Which Platform Does It Best (and Cheapest)?',
    description: 'Droptop includes client favorites with 5 GB free. Compare what to verify before choosing a paid photo selection workflow.',
    primaryQuery: 'client favorites photo gallery',
    dek: 'The cheapest selection tool is the one clients understand and photographers can turn into an editing list.',
    feature: {
      intro: [
        'Client favorites can replace email threads full of screenshot numbers, but a checkmark alone does not prove a selection workflow is complete. You need clear client access, reliable saved choices, and a usable handoff into production.',
        'Droptop includes client favorites on its $0 plan with 5 GB, unlimited galleries, and secure sharing. The supplied competitor facts do not document their favorites tools, so their current plans and export behavior need direct verification.',
      ],
      quickAnswer: [
        'Choose Droptop when you need a low-cost gallery where clients can favorite images without paying before the first real project. Choose another platform if a tested commenting, approval, or export workflow saves enough production time to justify its required tier.',
        '“Best” is not the longest feature list. It is the shortest reliable path from client choice to retouching, album design, or delivery.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'Client favorites', values: ['Included on Free', 'Verify current workflow', 'Verify current workflow', 'Verify current workflow'] },
        { label: 'Cost to start', values: ['$0/mo', '$0 with about 3 GB', 'Around $7/mo billed annually', 'Around $25/mo'] },
        { label: 'Free storage', values: ['5 GB', 'About 3 GB', 'Check current plan', 'Check current plan'] },
        { label: 'Gallery allowance', values: ['Unlimited on Free', 'Check current plan', 'Check current plan', 'Check current plan'] },
      ],
      whyBullets: [
        'The client interface determines response quality. Test favorites on a phone, reload the gallery, sign out, and confirm the selection remains attached to the right client.',
        'The photographer handoff determines labor. Before subscribing, verify whether selections can be filtered, downloaded, copied by filename, or exported in the format your editing workflow needs.',
        'Access controls still matter. Droptop pairs favorites with secure gallery sharing on Free, so a selection test does not require publishing the work openly.',
      ],
      alternative: [
        'Droptop Free offers 5 GB and unlimited galleries at $0/mo, which is enough to run a real selection pilot. Basic adds 10 GB, custom branding, a custom domain, full-resolution downloads, and more at $5/mo when the client-facing presentation needs to grow.',
        'Pixieset starts with about 3 GB free; Pic-Time starts around $7/mo annually; SmugMug’s delivery plan is around $25/mo as of this writing. Those price facts do not establish selection quality, so test the workflow rather than inferring it from cost.',
      ],
      checklistBullets: [
        'Ask one client to favorite on both phone and desktop, then change the selection and verify the final list.',
        'Confirm how filenames, duplicate names, gallery sets, notes, and multiple decision-makers are handled.',
        'Export the results into your real editing process before moving active galleries.',
      ],
      cta: 'Run your next client selection in Droptop with 5 GB free.',
      wordCount: 423,
    },
    related: ['custom-domains-photo-galleries', 'mobile-gallery-apps-compared'],
  }),
  featureArticle({
    slug: 'commission-free-gallery-sales',
    seoTitle: 'Commission-Free Gallery Sales Compared',
    h1: 'Commission-Free Sales: Which Gallery Platforms Actually Let You Keep 100%?',
    description: 'Droptop Basic includes commission-free sales at $5/mo. Learn what “keep 100%” does and does not mean before choosing a gallery.',
    primaryQuery: 'commission-free gallery sales',
    dek: 'Zero platform commission is useful, but it is not the same as zero cost on every transaction.',
    feature: {
      intro: [
        'A platform can charge no sales commission while payment processing, taxes, lab costs, shipping, refunds, and the subscription still reduce the amount you retain. “Keep 100%” should therefore mean no platform percentage taken from the sale, not that every dollar becomes profit.',
        'Droptop documents commission-free sales on Basic at $5/mo. The supplied competitor facts do not state current commission policies, so check each plan’s checkout terms before comparing net revenue.',
      ],
      quickAnswer: [
        'Choose Droptop Basic if a $5 monthly gallery with no platform sales commission covers your delivery and sales workflow. Choose a competing commerce ecosystem when its labs, automation, products, or client experience generate enough additional margin to exceed its plan and transaction costs.',
        'Compare one representative order from retail price to final payout. Marketing labels are less useful than a line-by-line settlement.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'Platform sales commission', values: ['Commission-free on Basic', 'Check current plan and terms', 'Check current plan and payment setup', 'Check current plan and terms'] },
        { label: 'Entry paid price', values: ['$5/mo', 'Around $8/mo', 'Around $7/mo billed annually', 'Around $25/mo'] },
        { label: 'Annual entry cost', values: ['$60/year', 'About $96/year', 'About $84/year', 'About $300/year'] },
        { label: 'Other selling costs', values: ['Processor, taxes, and fulfillment may still apply', 'Verify all fees', 'Verify all fees', 'Verify all fees'] },
      ],
      whyBullets: [
        'Small percentages compound. On $10,000 in annual gallery sales, every 5% platform fee would equal $500, before payment processing or fulfillment. Use the actual percentage from the current plan to run your own calculation.',
        'Subscription cost belongs in the margin calculation. Droptop Basic is $60/year; a plan around $25/mo is about $300/year before any per-order cost.',
        'A lower fee is not automatically a better store. Product range, lab quality, delivery reliability, taxes, refunds, and the time required to manage orders can matter more than a headline percentage.',
      ],
      alternative: [
        'Droptop Basic combines commission-free sales with 10 GB, full-resolution downloads, custom branding, a custom domain, and unlimited mobile gallery apps. That is a focused option for photographers who want the delivery layer and do not need to pay for a larger commerce stack.',
        'Before switching, request or inspect a real payout report from your current platform. Record gross sale, discount, tax, shipping, production, processor charge, platform commission, refund exposure, and net deposit.',
      ],
      checklistBullets: [
        'Read the current fee schedule for the exact plan, currency, payment method, and product type you sell.',
        'Price one common order on both platforms, including every fulfillment and transaction cost.',
        'Keep accounting and tax records before closing a store or moving client galleries.',
      ],
      cta: 'Compare commission-free sales on Droptop Basic for $5/mo.',
      wordCount: 430,
    },
    related: ['email-campaigns-droptop-vs-mailchimp', 'custom-domains-photo-galleries'],
  }),
  featureArticle({
    slug: 'mobile-gallery-apps-compared',
    seoTitle: 'Mobile Gallery Apps: Pixieset vs. Droptop',
    h1: 'Mobile Gallery Apps Compared: Pixieset vs. Droptop vs. Pic-Time',
    description: 'Droptop Basic includes unlimited mobile gallery apps for $5/mo. Compare the client experience and plan details to verify.',
    primaryQuery: 'mobile gallery apps for photographers',
    dek: 'A mobile gallery app is valuable when clients reopen it, not merely when a pricing page lists it.',
    feature: {
      intro: [
        'Clients experience most galleries through a phone, yet “mobile app” can describe very different things: an installable gallery, a saved web experience, or a native app. The label matters less than how quickly the client can open, browse, favorite, and download.',
        'Droptop Basic includes unlimited mobile gallery apps at $5/mo. The supplied competitor facts do not specify Pixieset or Pic-Time app limits, so verify their current qualifying plans and client behavior directly.',
      ],
      quickAnswer: [
        'Choose Droptop Basic when unlimited client gallery apps, a custom domain, full-resolution downloads, and straightforward photo-video delivery meet the job. Choose Pixieset or Pic-Time when a tested mobile workflow in its wider ecosystem is worth the current required tier.',
        'Send yourself a real gallery before subscribing. Installation steps, branding, offline behavior, sharing, and updates can affect whether clients use the experience twice.',
      ],
      columns: ['Droptop', 'Pixieset', 'Pic-Time'],
      comparisonRows: [
        { label: 'Mobile gallery apps', values: ['Unlimited on Basic', 'Check current plan and limits', 'Check current plan and limits'] },
        { label: 'Relevant starting price', values: ['$5/mo Basic', 'Around $8/mo paid entry', 'Around $7/mo billed annually'] },
        { label: 'Free storage', values: ['5 GB', 'About 3 GB', 'Check current plan'] },
        { label: 'Video fact supplied', values: ['30 min HD on Basic', 'Not supplied', 'Video plans start around $31/mo'] },
      ],
      whyBullets: [
        'A short install flow improves adoption. Count the taps from message to saved gallery and check whether the client needs an account, browser permission, or repeated login.',
        'Updates should be predictable. Ask whether adding or replacing images refreshes the client’s saved experience and whether old links continue to resolve.',
        'Unlimited matters for studios delivering many families, teams, events, or mini sessions. Droptop does not meter the number of mobile gallery apps on Basic.',
      ],
      alternative: [
        'At $5/mo, Droptop Basic costs $60/year and includes 10 GB, custom branding, a custom domain, full-resolution downloads, 100 campaign emails monthly, commission-free sales, and unlimited mobile gallery apps. The value comes from using those features together, not from the app label alone.',
        'Pixieset paid plans start around $8/mo and Pic-Time around $7/mo with annual billing as of this writing. Confirm which current tier includes the mobile experience you expect, then compare annual checkout totals and limits.',
      ],
      checklistBullets: [
        'Test installation, gallery reopening, favorites, sharing, and downloads on both iPhone and Android if your clients use both.',
        'Check branding, domain behavior, image updates, gallery expiry, and what clients see after cancellation.',
        'Move one low-risk gallery first and keep the original link active during the test.',
      ],
      cta: 'Create unlimited mobile gallery apps with Droptop Basic for $5/mo.',
      wordCount: 413,
    },
    related: ['client-favorites-selection-tools', 'video-delivery-pictime-vs-droptop'],
  }),
  featureArticle({
    slug: 'bulk-sharing-collection-management',
    seoTitle: 'Bulk Sharing and Gallery Collection Management',
    h1: "Bulk Sharing and Collection Management: The Feature You Didn't Know You Needed",
    description: 'Droptop Pro adds bulk share collections with 1TB for $20/mo. See when batch delivery saves enough time to justify the tier.',
    primaryQuery: 'bulk share photo collections',
    dek: 'Batch sharing becomes valuable when repetitive delivery work starts costing more than storage.',
    feature: {
      intro: [
        'Sending one gallery is easy. Sending forty collections to coordinators, editors, teams, or repeat clients is where copying links and checking permissions becomes a production task.',
        'Droptop Pro includes bulk share collections at $20/mo with 1,000 GB. Because the supplied competitor facts do not document equivalent bulk controls, this guide focuses on when the workflow pays for itself and what you must verify elsewhere.',
      ],
      quickAnswer: [
        'Choose Droptop Pro when batch sharing, RAW delivery, 4K video, and large capacity belong in the same recurring workflow. Stay on a smaller plan when most jobs involve a single client and a single gallery; Basic or Plus may cover delivery without paying for unused operational scale.',
        'A bulk tool should reduce clicks without weakening privacy. Test recipient selection, permission boundaries, link behavior, and correction steps before using it on active client work.',
      ],
      columns: galleryColumns,
      comparisonRows: [
        { label: 'Bulk share collections', values: ['Included on Pro', 'Check current plan', 'Check current plan', 'Check current plan'] },
        { label: 'Compared plan price', values: ['$20/mo Pro', 'Around $8/mo entry', 'Professional around $21/mo', 'Around $25/mo delivery'] },
        { label: 'Storage', values: ['1,000 GB', 'About 3 GB free', 'Not supplied', 'Not supplied'] },
        { label: 'Related Pro features', values: ['RAW support; 2 hrs 4K video', 'Check current plan', 'Check current plan', 'RAW is a paid add-on'] },
      ],
      whyBullets: [
        'The time saving is measurable. If batch sharing removes ten minutes from thirty deliveries each month, it returns five hours; compare the value of that time with the $20 subscription.',
        'Consistency improves when the same collection set reaches the right stakeholders together. This matters for tournaments, schools, corporate events, agencies, and multi-day productions.',
        'Capacity supports the workflow. Pro’s 1,000 GB, RAW support, and two hours of 4K video suit mixed collections that would outgrow a small delivery tier.',
      ],
      alternative: [
        'Droptop Pro costs $240/year. Pic-Time Professional is around $21/mo, or about $252/year, and SmugMug delivery is around $25/mo, or about $300/year, as of this writing; neither supplied fact confirms bulk sharing, so verify the exact plan before comparing.',
        'If bulk sharing is not yet necessary, Droptop Plus provides 100 GB and one hour of HD video at $12/mo. Upgrade based on a repeated workflow problem, not the possibility that one may appear later.',
      ],
      checklistBullets: [
        'Map who receives which collections and identify any client, team, or project boundaries that must never cross.',
        'Test revocation, corrected links, mobile access, download rights, and how recipients distinguish similar collection names.',
        'Measure delivery time for a month so the upgrade decision is tied to actual labor.',
      ],
      cta: 'Compare bulk collection sharing and 1TB on Droptop Pro for $20/mo.',
      wordCount: 435,
    },
    related: ['raw-photo-delivery-compared', 'email-campaigns-droptop-vs-mailchimp'],
  }),
  featureArticle({
    slug: 'email-campaigns-droptop-vs-mailchimp',
    seoTitle: 'Photographer Email: Droptop vs. Mailchimp',
    h1: "Email Campaigns for Photographers: Droptop's Built-In Tool vs. Paying for Mailchimp",
    description: 'Droptop includes 100 campaign emails at $5/mo and scales to 5,000 at $20/mo. Compare when a separate email tool is necessary.',
    primaryQuery: 'email campaigns for photographers',
    dek: 'A separate email platform earns its place only when the marketing workflow needs more than gallery follow-up.',
    feature: {
      intro: [
        'Photographers often pay for gallery software and a separate email platform before asking how many campaign messages they actually send. For client follow-up tied to delivery, a built-in allowance may cover the job with less list movement and fewer subscriptions.',
        'Droptop includes 100 campaign emails monthly on Basic at $5, 500 on Plus at $12, and 5,000 on Pro at $20. No Mailchimp pricing was supplied for this comparison, so verify its current plan, contact limits, send limits, and billing rules directly.',
      ],
      quickAnswer: [
        'Choose Droptop’s built-in tool for focused gallery-related campaigns that fit the documented monthly allowances. Keep or choose Mailchimp when you need a dedicated marketing system and its current automation, segmentation, analytics, integrations, or list management capabilities justify another subscription.',
        'This is not a claim that the tools are identical. It is a test of whether a photographer needs a separate platform for the messages being sent today.',
      ],
      columns: ['Droptop Basic', 'Droptop Plus', 'Droptop Pro', 'Mailchimp'],
      comparisonRows: [
        { label: 'Monthly price', values: ['$5', '$12', '$20', 'Check current pricing'] },
        { label: 'Campaign emails per month', values: ['100', '500', '5,000', 'Check current plan and send limits'] },
        { label: 'Gallery storage', values: ['10 GB', '100 GB', '1,000 GB', 'Not a gallery storage plan'] },
        { label: 'Delivery features', values: ['Custom domain; HD video', '1 hr HD video', '2 hrs 4K; RAW; bulk share', 'Verify current marketing features'] },
      ],
      whyBullets: [
        'Volume determines fit. A portrait photographer sending a small rebooking or gallery reminder campaign may stay within 100 or 500 messages; a larger audience can require Pro or a dedicated email tool.',
        'Workflow determines value. Built-in messages can reduce exports and subscription overlap, while a specialist platform may be stronger when marketing spans leads, clients, products, and long automated sequences.',
        'Consent and list quality still apply. Keep permission records, honor unsubscribes, protect client data, and avoid treating every gallery recipient as a general marketing subscriber.',
      ],
      alternative: [
        'Droptop Basic costs $60/year and combines 100 monthly campaign emails with 10 GB, custom branding, a custom domain, full-resolution downloads, 30 minutes of HD video, unlimited mobile gallery apps, and commission-free sales. Plus costs $144/year; Pro costs $240/year.',
        'Compare those totals with your current gallery subscription plus Mailchimp’s current annual checkout price. If a dedicated platform saves measurable campaign work or produces revenue, keep it; if not, consolidation may be the cleaner decision.',
      ],
      checklistBullets: [
        'Count actual monthly sends, contacts, automations, segments, and team users over the last quarter.',
        'Export lists, consent records, unsubscribes, templates, and performance reports before changing tools.',
        'Send a small test campaign and verify formatting, links, replies, unsubscribe handling, and delivery reporting.',
      ],
      cta: 'Match your gallery and campaign volume to a Droptop plan from $5/mo.',
      wordCount: 435,
    },
    related: ['commission-free-gallery-sales', 'bulk-sharing-collection-management'],
  }),
];
