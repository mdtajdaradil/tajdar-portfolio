import Link from 'next/link';
import { Chips, Head, Actions, Cta, ProjectCard } from '@/components/Bits';
import { SNAPSHOT, EXP_KPI, PILLARS, TIERS, CASES, JOURNEY, SITE } from '@/lib/data';
import { SERVICE_COUNT } from '@/lib/services';
import { gmailLink } from '@/lib/contact';
const K = ({ c, children }) => <b className={'k' + c}>{children}</b>;
const ABOUT = [
  <>Nice to meet you! I’m Tajdar, a <K c="g">Full Stack Developer</K> from Ranchi.</>,
  <>For nearly <K c="y">3 years</K> I have worked on <K c="b">live client projects</K>: nonprofit, e-commerce, sports and education sites.</>,
  <>Every day I work in <K c="g">Drupal 10</K>, <K c="b">PHP</K> and <K c="y">Twig</K>: custom modules, content architecture and <K c="r">Pantheon</K> releases.</>,
  <>On my own I run a <K c="g">Shopify</K> store in <K c="b">Liquid</K>, with <K c="y">Razorpay</K>, COD and speed work.</>,
  <>I’m also comfortable with <K c="b">React</K>, <K c="g">Next.js</K> and <K c="y">WordPress</K>, so I can pick the right tool for the job.</>,
  <>Now I’m looking for a <K c="g">full-time role</K> where I can <K c="r">build</K>, <K c="b">own</K> and <K c="y">grow</K>.</>,
];
const PROMO_POINTS = ['Business websites in WordPress or Drupal', 'Online stores on Shopify and Drupal Commerce', 'Web applications in React and Next.js', 'Redesign, migration, speed and ongoing support'];
const PROMO_LINKS = [
  ['business-website', 'Business website', 'Clear, fast and mobile-friendly'],
  ['wordpress-website', 'WordPress website', 'Easy to edit and manage yourself'],
  ['shopify-store', 'Online store', 'Shopify with Razorpay and COD'],
  ['react-nextjs-app', 'React and Next.js app', 'Fast, modern web applications'],
  ['website-redesign', 'Website redesign', 'Fresh look, same content and rankings'],
  ['maintenance-support', 'Support and updates', 'A developer you can message'],
];
const QUOTE = gmailLink('Website or web app project');
const FEATURED = ['nayan', 'oxfam', 'cricpredictor'].map(id => CASES.find(c => c.id === id));
export default function Home() {
  return (<>
    <section className="hero">
      <span className="bgw" aria-hidden="true">develop</span>
      <div className="w hc">
        <span className="tag">home</span>
        <h1>Hi, I’m Tajdar, a <em>full stack</em> developer</h1>
        <p className="lead">I build and ship Drupal 10 sites, Shopify stores, WordPress websites and React or Next.js apps, from Twig and Liquid templates to custom PHP modules, payments and production support.</p>
        <Actions />
        <p className="hl">Want a website or web app built (WordPress, React, Next.js, Drupal or Shopify)? <Link className="lk" href="/services">See my services →</Link></p>
      </div>
      <div className="w"><div className="win ed" data-r>
        <div className="wh"><span>about-me.md</span><i /><i /><i /></div>
        <ol>{ABOUT.map((l, i) => <li key={i}>{l}</li>)}</ol>
      </div></div>
    </section>
    <section className="sec"><div className="w split">
      <div><Head k="snapshot" t="The 30-second version." p="Everything a recruiter usually asks first." /></div>
      <dl className="snap win">{SNAPSHOT.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div></section>

    <section className="kpis"><div className="w"><ul>{EXP_KPI.map(([n, s, l]) => <li key={l}><b>{n}{s && <small> {s}</small>}</b><span>{l}</span></li>)}</ul></div></section>

    <section className="sec" id="build"><div className="w"><div className="promo" data-r>
      <div>
        <span className="st"><i />Open for freelance projects</span>
        <h2>Need a website or web application built?</h2>
        <p className="lead">From a business website or online store to a custom web app, I take it from idea to launch and support. Tell me what you need and I will reply within a day.</p>
        <ul className="bl pm-b">{PROMO_POINTS.map(x => <li key={x}>{x}</li>)}</ul>
        <div className="row"><Link className="btn p" href="/services">Explore all services →</Link><a className="btn" href={QUOTE} target="_blank" rel="noopener noreferrer">Request a quote</a><a className="btn" href={SITE.wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
        <p className="cmt">Fixed or milestone-based quotes · Clients in India and abroad · Email and WhatsApp</p>
      </div>
      <div className="win">
        <div className="wh"><span>what-do-you-need.sh</span><i /><i /><i /></div>
        <ul className="pm-list">{PROMO_LINKS.map(([id, t, d]) => <li key={id}><Link href={'/services#' + id}><b>{t}</b><span>{d}</span><em>→</em></Link></li>)}</ul>
        <Link className="pm-all" href="/services">See all {SERVICE_COUNT} services and how I work →</Link>
      </div>
    </div></div></section>

    <section className="sec"><div className="w"><Head k="Why me" t="What a team gets." p="What you can expect from me from the first sprint." />
      <div className="g4">{PILLARS.map(([t, d], i) => <div key={t} className="card" data-r style={{ '--d': i }}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="mu">{d}</p></div>)}</div></div></section>

    <section className="sec alt"><div className="w"><Head k="Skills" t="Tools I work with." p="Grouped by how often I use them." />
      <div className="tiers">{TIERS.map(([t, , a]) => <div key={t} className="tier" data-r><h3>{t}</h3><Chips a={a} /></div>)}</div></div></section>

    <section className="sec"><div className="w"><div className="hrow"><Head k="Selected work" t="Live projects you can open." /><Link className="lk" href="/projects">All 5 case studies →</Link></div>
      <div className="g3">{FEATURED.map((c, i) => <ProjectCard key={c.id} c={c} i={i} />)}</div></div></section>

    <section className="sec alt"><div className="w"><div className="hrow"><Head k="Experience" t="From intern to full stack developer." /><Link className="lk" href="/experience">Full experience →</Link></div>
      <ol className="tl">{JOURNEY.map(([d, t, p]) => <li key={t} data-r><time>{d}</time><div><h3>{t}</h3><p className="mu">{p}</p></div></li>)}</ol></div></section>

    <Cta />
  </>);
}