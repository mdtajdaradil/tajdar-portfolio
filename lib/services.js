// ---- Services page content. Edit freely. ----
// Each service: [id, title, short summary, who it is for, what you get, tools, proof project id or null]
export const SERVICE_GROUPS = [
  { id: 'websites', t: 'Websites', d: 'Business sites, landing pages and redesigns.', items: [
    ['business-website', 'Business website', 'A clear, fast, mobile-friendly site that explains what you do and makes it easy to contact you.', 'Clinics, schools, shops, agencies and small companies that need a proper web presence.',
      ['Page structure and content layout planned with you', 'Responsive build for phone, tablet and desktop', 'Contact forms and WhatsApp or email links', 'Basic on-page SEO: titles, headings, meta and clean URLs', 'Editor-friendly setup so you can update text yourself'], ['Drupal 10', 'Twig', 'HTML5', 'SCSS'], 'oxfam'],
    ['landing-page', 'Landing page', 'One focused page built to get a single action: a call, an enquiry or a sign-up.', 'Campaigns, launches, events and offers.',
      ['One clear message and one clear button', 'Fast loading, light on scripts and images', 'Form or WhatsApp lead capture', 'Layout that holds up on small screens', 'Tracking-ready structure'], ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'], null],
    ['website-redesign', 'Website redesign', 'Give an old site a fresh, responsive look without losing the content and rankings you already have.', 'Sites that look dated, break on phones or are hard to update.',
      ['Review of what works and what does not', 'New responsive layout and cleaner navigation', 'Content kept and URLs mapped so search traffic is not lost', 'Accessibility and speed fixes along the way', 'Handover notes for your team'], ['Twig', 'SCSS', 'Bootstrap 5', 'Figma to code'], 'maltalingua'],
    ['wordpress-website', 'WordPress website', 'A WordPress site you can manage yourself: your design, the pages you need and a clean admin for you and your team.', 'Businesses, bloggers, clinics, schools and agencies that want an easy-to-edit website.',
      ['Theme setup or custom theme work to match your design', 'Pages, menus, forms and blog set up the way you will use them', 'Plugins chosen carefully, so the site stays light and secure', 'Responsive layout, basic SEO and speed settings', 'A short guide so you can edit content yourself'], ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript'], null],
  ] },
  { id: 'stores', t: 'Online stores', d: 'Shopify and Drupal Commerce stores that sell.', items: [
    ['shopify-store', 'Shopify store setup', 'A store ready to sell, with products, collections, payments and shipping set up the way your customers buy.', 'Brands starting to sell online, or moving to Shopify.',
      ['Store structure, collections and product pages', 'Razorpay, COD and partial payment options', 'Shipping rules, order tracking and reviews', 'Metafields and variants for custom product options', 'Support after launch'], ['Shopify', 'Liquid', 'Razorpay', 'Metafields'], 'nayan'],
    ['shopify-theme', 'Shopify theme customization', 'Custom sections and templates on Dawn or your current theme, built to your design.', 'Stores that need features a standard theme does not have.',
      ['Custom sections for home, product and collection pages', 'Product options such as lens or size customization', 'Wishlist and other storefront features', 'Cleaner, lighter theme code', 'Tested on real devices before release'], ['Liquid', 'Dawn', 'JavaScript', 'CSS3'], 'nayan'],
    ['drupal-commerce', 'Drupal Commerce store', 'A store on Drupal for sites that need content, catalog and shop in one system.', 'Businesses already on Drupal, or those that need strong content and catalog control.',
      ['Product catalog with filters', 'User accounts and order flow', 'Blog and content pages beside the shop', 'On-page SEO for product pages', 'Pantheon-ready releases'], ['Drupal Commerce', 'PHP', 'Twig', 'Views'], 'cricketdiscounts'],
  ] },
  { id: 'drupal', t: 'Drupal work', d: 'CMS builds, custom code and upgrades.', items: [
    ['drupal-cms', 'Drupal 10 CMS build', 'A site where editors build and update pages on their own, without calling a developer each time.', 'Nonprofits, publishers, schools and teams with many pages and many editors.',
      ['Content model planned around how editors work', 'Layout Builder and Paragraphs for flexible pages', 'Views for listings, Webforms for enquiries', 'Roles and permissions', 'Editor guide at handover'], ['Drupal 10', 'Layout Builder', 'Paragraphs', 'Webforms'], 'oxfam'],
    ['custom-theme-modules', 'Custom theme and modules', 'Twig themes and PHP modules for things the contributed modules do not cover.', 'Sites that need custom behaviour, hooks or services.',
      ['Twig theme with SCSS and reusable components', 'Custom modules using hooks and services', 'Clean, documented code in Git', 'Composer and Drush workflow', 'Debugging of module conflicts, routing and caching'], ['PHP', 'Twig', 'Composer', 'Drush'], 'oxfam'],
    ['migration-upgrade', 'Migration and upgrade', 'Move an old Drupal 7 site to Drupal 10, or any older site to a modern setup, with content intact.', 'Sites on end-of-life Drupal 7 or other aging platforms.',
      ['Audit of content, modules and theme', 'Theme rebuilt in Twig and made responsive', 'Modules replaced or rewritten for Drupal 10', 'Accessibility and speed pass', 'Staged testing before go-live'], ['Drupal 7 to 10', 'Twig', 'PHP', 'Pantheon'], 'maltalingua'],
  ] },
  { id: 'apps-support', t: 'Web apps and support', d: 'React and Next.js apps, integrations, speed and ongoing care.', items: [
    ['react-nextjs-app', 'React and Next.js web application', 'Fast, modern web apps and sites built with React and Next.js, from dashboards and portals to quick marketing sites. This portfolio is built the same way.', 'Startups and businesses that need an interactive app, or a very fast, search-friendly site.',
      ['Component-based UI built from your design', 'Next.js routing and server rendering for fast, SEO-friendly pages', 'Forms and API integration', 'Responsive, accessible and quick on mobile', 'Clean, organised code that is ready to deploy'], ['React.js', 'Next.js', 'JavaScript ES6+', 'Tailwind CSS', 'REST APIs'], null],
    ['api-web-apps', 'API integration and web apps', 'Bring outside data into your site, or build a small web app around your process.', 'Sites that need live data, or tools beyond a normal page.',
      ['REST API integration with external services', 'Custom content types and taxonomy for the data', 'Views and layouts to present it clearly', 'Error handling for when the outside service is down', 'Small Next.js or JavaScript front ends when needed'], ['REST APIs', 'Drupal 10', 'JavaScript', 'Next.js'], 'cricpredictor'],
    ['speed-seo-accessibility', 'Speed, SEO and accessibility', 'Make an existing site load faster, rank better and work for everyone.', 'Slow stores, sites that do not show on Google, or sites that fail accessibility checks.',
      ['Third-party script and image clean-up', 'Layout-shift fixes', 'Titles, headings, meta and structure for search', 'Keyboard, contrast and screen reader basics', 'A short list of what changed and why'], ['Lighthouse', 'JavaScript', 'CSS3', 'Shopify', 'Drupal'], 'nayan'],
    ['maintenance-support', 'Maintenance and support', 'Ongoing care after launch: fixes, updates and small improvements.', 'Owners who want a developer they can message when something needs changing.',
      ['Bug fixes and small feature requests', 'Core, module and theme updates', 'Backups and safe release steps', 'Quick replies by email or WhatsApp', 'Clear notes on every change'], ['Drupal', 'Shopify', 'Git', 'Pantheon'], 'nayan'],
  ] },
];

export const SERVICE_COUNT = SERVICE_GROUPS.reduce((n, g) => n + g.items.length, 0);

export const SV_PROCESS = [
  ['Brief', 'You tell me what you need, who it is for and any deadline. I ask only what I need to scope it.'],
  ['Scope and quote', 'I write down what is included, what is not and how long it should take, then share a fixed or milestone-based quote.'],
  ['Build', 'I build in small steps and show you progress, so there are no surprises at the end.'],
  ['Review', 'You review on a staging link. I fix feedback and test on real phones and browsers.'],
  ['Launch', 'I handle the release, check forms, payments and SEO basics, and keep a rollback ready.'],
  ['Support', 'After launch I stay available for fixes and updates, by email or WhatsApp.'],
];

export const SV_WHY = [
  ['One person from brief to launch', 'You talk to the developer who builds your site. No hand-offs, no lost messages.'],
  ['Real client experience', 'Nearly three years on live Drupal 10 and Shopify projects, plus a store I still support for a real client. I also work with WordPress, React and Next.js.'],
  ['Built for editors and owners', 'I set sites up so you can update them yourself, and I leave notes so nothing stays a mystery.'],
  ['Indian payment habits understood', 'Razorpay, COD, partial payments, shipping and tracking, set up the way local customers buy.'],
];

export const SV_INDUSTRIES = [
  ['Business', '/services/business.webp'], ['E-commerce', '/services/ecommerce.webp'], ['Education', '/services/education.webp'], ['Healthcare', '/services/hospital.webp'],
  ['NGOs and nonprofits', '/services/ngo.webp'], ['Pharmacy', '/services/pharmacy.webp'], ['Portfolios and personal sites', '/services/portfolio.webp'], ['Web apps', '/services/webapp.webp'],
];

export const SV_FAQ = [
  ['How do you price a project?', 'After the brief I send a written scope with a fixed price or milestone-based price. I do not guess a number before I understand the work.'],
  ['How long does a project take?', 'It depends on size. A landing page can take days, a store or a migration takes weeks. The quote includes a timeline you can plan around.'],
  ['Do I own the code and content?', 'Yes. The site, content and code are yours at handover, and I keep the work in Git so it is easy to move or continue.'],
  ['Can you work on a site someone else built?', 'Yes. I audit the code first, tell you what I find, and then fix or extend it.'],
  ['Do you offer support after launch?', 'Yes. Small fixes are quick, and for regular updates we can agree a simple monthly arrangement.'],
  ['Which platform should I choose?', 'Shopify is usually fastest for a store that mainly sells products. WordPress suits simple sites and blogs that you want to edit yourself. Drupal fits when content, many editors or custom logic matter most. React and Next.js suit custom web apps and very fast sites. I will tell you honestly which one suits you.'],
  ['How do we communicate?', 'Email and WhatsApp. I usually reply within a day, and I work with clients in India and abroad.'],
];
// ---- Platform finder ----
// m = scores out of 5, in the same order as SV_METERS. Edit the text and numbers freely.
export const SV_METERS = ['Easy to edit yourself', 'Custom flexibility', 'Speed to launch', 'Built-in selling'];
export const SV_PLATFORMS = [
  { id: 'wordpress', n: 'WordPress', tag: 'Easy to edit, quick to launch', best: 'Business sites, blogs, clinics and schools', m: [5, 3, 5, 2], time: '1 to 3 weeks', care: 'Core, theme and plugin updates', proof: null, svc: 'wordpress-website' },
  { id: 'drupal', n: 'Drupal 10', tag: 'Structured content for many editors', best: 'Nonprofits, publishers and large content sites', m: [4, 5, 3, 3], time: '3 to 8 weeks', care: 'Core and module updates', proof: { t: 'Oxfam Pacific', h: '/projects#oxfam' }, svc: 'drupal-cms' },
  { id: 'shopify', n: 'Shopify', tag: 'A store that is ready to sell', best: 'Brands that sell products online', m: [5, 3, 4, 5], time: '2 to 5 weeks', care: 'Mostly handled by Shopify; theme and app checks', proof: { t: 'Nayan Sukh Exclusive', h: '/projects#nayan' }, svc: 'shopify-store' },
  { id: 'nextjs', n: 'React and Next.js', tag: 'Custom, fast and interactive', best: 'Web apps, dashboards and custom-designed fast sites', m: [2, 5, 3, 2], time: '3 to 8 weeks', care: 'Code updates, hosting and monitoring', proof: { t: 'This portfolio', h: '/' }, svc: 'react-nextjs-app' },
];
export const SV_GOALS = [
  { id: 'site', q: 'A business or portfolio website', pick: 'wordpress', sum: 'The simplest way to get a clear, good-looking site that you can update yourself.',
    why: ['You edit text, pages and blog posts without a developer', 'Fastest route from brief to launch', 'Plugins cover forms, SEO and backups, kept light and secure'],
    alt: 'Drupal 10 if you need strict roles, complex content types or a large editing team.' },
  { id: 'store', q: 'An online store', pick: 'shopify', sum: 'The quickest and safest way to start selling, with checkout and inventory already built in.',
    why: ['Payments, checkout and orders work out of the box', 'Razorpay, COD and partial payments set up for Indian customers', 'Hosting, updates and security are handled by Shopify'],
    alt: 'Drupal Commerce when the shop has to live inside a content-heavy site.' },
  { id: 'editors', q: 'A large site with many editors', pick: 'drupal', sum: 'Built for sites where many people publish and the content has real structure.',
    why: ['Editors rearrange pages with Layout Builder and Paragraphs', 'Fine-grained roles, permissions and workflows', 'Handles a lot of structured content without slowing down'],
    alt: 'WordPress for a smaller team with simpler content needs.' },
  { id: 'app', q: 'A custom web app or dashboard', pick: 'nextjs', sum: 'The right tool when the site behaves like an app, not just a set of pages.',
    why: ['Interactive interfaces built from reusable React components', 'Server rendering keeps pages fast and search friendly', 'Connects to any API or backend you already have'],
    alt: 'Drupal with a REST API when editors still need a CMS behind the app.' },
];

// ---- Selected work on the services page: [case id, service id, service name] ----
export const SV_FEATURED = [
  ['nayan', 'shopify-store', 'Shopify store setup'],
  ['oxfam', 'drupal-cms', 'Drupal 10 CMS build'],
  ['maltalingua', 'migration-upgrade', 'Migration and upgrade'],
];