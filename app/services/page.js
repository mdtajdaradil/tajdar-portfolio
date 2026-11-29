import Link from 'next/link';
import { Chips, Head, PageHead, Cta } from '@/components/Bits';
import { SITE, CASES } from '@/lib/data';
import { gmailLink } from '@/lib/contact';
import { SERVICE_GROUPS, SERVICE_COUNT, SV_PROCESS, SV_WHY, SV_INDUSTRIES, SV_FAQ } from '@/lib/services';
export const metadata = {
  title: 'Services',
  description: 'Website and web application services by Md. Tajdar Adil: Drupal 10, Shopify, WordPress, React and Next.js. Business websites, landing pages, redesigns, online stores, custom themes and modules, migrations, speed and SEO work, and ongoing support.',
  alternates: { canonical: '/services' },
};
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const mail = s => gmailLink('Project enquiry: ' + s);
export default function Services() {
  return (<>
    <PageHead k="Freelance and contract work" t="Websites and stores, built end to end." p={`Drupal 10, Shopify, WordPress, React and Next.js work for businesses, nonprofits and shops. ${SERVICE_COUNT} services, one developer, from brief to launch and support.`}>
      <ul className="chips">{SERVICE_GROUPS.map(g => <li key={g.id}><a href={'#' + g.id}>{g.t}</a></li>)}</ul>
      <div className="row"><a className="btn p" href={mail('General')} {...ext}>Start a project</a><a className="btn" href={SITE.wa} {...ext}>WhatsApp</a><Link className="btn" href="/projects">See live work</Link></div>
    </PageHead>

    {SERVICE_GROUPS.map((g, gi) => { const base = SERVICE_GROUPS.slice(0, gi).reduce((n, x) => n + x.items.length, 0); return (
      <section key={g.id} id={g.id} className={'sec' + (gi % 2 ? ' alt' : '')}><div className="w">
        <Head k={g.t} t={g.d} />
        <div className="svlist">{g.items.map(([id, t, sum, who, gets, tools, proof], i) => {
          const c = proof && CASES.find(x => x.id === proof);
          return (<article key={id} id={id} className="card sv" data-r style={{ '--d': i }}>
            <header><span className="num">{String(base + i + 1).padStart(2, '0')}</span><h3>{t}</h3><p className="mu">{sum}</p></header>
            <div className="svb">
              <div><h4>Best for</h4><p>{who}</p><h4 style={{ marginTop: 16 }}>Tools</h4><Chips a={tools} /></div>
              <div><h4>What you get</h4><ul className="bl">{gets.map(x => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <p className="pl">{c && <Link className="lk" href={'/projects#' + c.id}>Proof: {c.n}</Link>}<a className="lk" href={mail(t)} {...ext}>Ask about this →</a></p>
          </article>);
        })}</div>
      </div></section>
    ); })}

    <section className="sec"><div className="w"><Head k="Process" t="How a project runs." p="Six steps, the same every time, so you always know what happens next." />
      <ol className="g3 plan">{SV_PROCESS.map(([t, d], i) => <li key={t} className="card" data-r style={{ '--d': i % 3 }}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="mu">{d}</p></li>)}</ol></div></section>

    <section className="sec alt"><div className="w"><Head k="Why me" t="What you can expect." />
      <div className="g4">{SV_WHY.map(([t, d], i) => <div key={t} className="card" data-r style={{ '--d': i }}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="mu">{d}</p></div>)}</div></div></section>

    <section className="sec"><div className="w"><Head k="Who I build for" t="Industries and site types." p="The kinds of sites I have worked on or can take on." />
      <ul className="inds">{SV_INDUSTRIES.map(([t, src], i) => <li key={t} data-r style={{ '--d': i % 4 }}><img src={src} alt="" width="720" height="940" loading="lazy" decoding="async" /><span>{t}</span></li>)}</ul></div></section>

    <section className="sec alt"><div className="w split">
      <div><Head k="FAQ" t="Before you write to me." p="Short answers to what clients usually ask first." /></div>
      <div className="faq" data-r>{SV_FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p className="mu" style={{ marginTop: 10 }}>{a}</p></details>)}</div>
    </div></section>

    <Cta h="Have a project in mind?" p="Send a short brief or a link to your current site. I reply within a day with questions or a rough plan." subject="Project enquiry" note="Ranchi, India · Working with clients in India and abroad · Email and WhatsApp" />
  </>);
}