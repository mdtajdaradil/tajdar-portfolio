'use client';
import Link from 'next/link';
import { useState } from 'react';
import { SV_PLATFORMS, SV_METERS, SV_GOALS } from '@/lib/services';
import { gmailLink } from '@/lib/contact';
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const Meter = ({ v, l }) => <span className="mt" role="img" aria-label={`${l}: ${v} out of 5`}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= v ? 'on' : ''} />)}</span>;
export default function PlatformFinder() {
  const [gid, setGid] = useState(SV_GOALS[0].id);
  const g = SV_GOALS.find(x => x.id === gid), p = SV_PLATFORMS.find(x => x.id === g.pick);
  return (<>
    <div className="win" data-r>
      <div className="wh"><span>pick-a-platform.sh</span><i /><i /><i /></div>
      <div className="pf">
        <div className="pf-q">
          <p className="pf-p"><b>$</b> what are you building?</p>
          <div className="pf-o" role="group" aria-label="What are you building?">
            {SV_GOALS.map((x, i) => <button key={x.id} type="button" className="pf-b" aria-pressed={x.id === gid} onClick={() => setGid(x.id)}><i>{String(i + 1).padStart(2, '0')}</i>{x.q}</button>)}
          </div>
          <p className="pf-h">Not sure which one is yours? <a href={gmailLink('Which platform should I choose?')} {...ext}>Tell me about the project</a> and I will suggest the right fit.</p>
        </div>
        <div className="pf-r" aria-live="polite">
          <span className="pf-l">&gt; recommended platform</span>
          <h3 className="pf-n">{p.n}</h3>
          <p className="mu">{g.sum}</p>
          <ul className="bl">{g.why.map(x => <li key={x}>{x}</li>)}</ul>
          <div className="pf-m">{SV_METERS.map((l, i) => <div key={l}><span className="l">{l}</span><Meter v={p.m[i]} l={l} /></div>)}</div>
          <p className="pf-alt"><b>Also consider:</b> {g.alt}</p>
          <div className="row" style={{ marginTop: 4 }}>
            <a className="btn p" href={gmailLink('Platform advice: ' + p.n)} {...ext}>Discuss {p.n} →</a>
            <a className="btn" href={'#' + p.svc}>See the service</a>
          </div>
        </div>
      </div>
    </div>

    <div className="win pf-t" data-r>
      <div className="wh"><span>compare-platforms.md</span><i /><i /><i /></div>
      <div className="pft"><table>
        <caption className="pf-sr">Comparison of WordPress, Drupal 10, Shopify and React with Next.js</caption>
        <thead><tr><th scope="col"><span className="pf-sr">Platform</span></th>{SV_PLATFORMS.map(x => <th key={x.id} scope="col" className={x.id === p.id ? 'on' : undefined}>{x.n}</th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Best for</th>{SV_PLATFORMS.map(x => <td key={x.id} className={x.id === p.id ? 'on' : undefined}>{x.best}</td>)}</tr>
          {SV_METERS.map((l, i) => <tr key={l}><th scope="row">{l}</th>{SV_PLATFORMS.map(x => <td key={x.id} className={x.id === p.id ? 'on' : undefined}><Meter v={x.m[i]} l={l} /></td>)}</tr>)}
          <tr><th scope="row">Typical build time</th>{SV_PLATFORMS.map(x => <td key={x.id} className={x.id === p.id ? 'on' : undefined}>{x.time}</td>)}</tr>
          <tr><th scope="row">Ongoing care</th>{SV_PLATFORMS.map(x => <td key={x.id} className={x.id === p.id ? 'on' : undefined}>{x.care}</td>)}</tr>
          <tr><th scope="row">My work with it</th>{SV_PLATFORMS.map(x => <td key={x.id} className={x.id === p.id ? 'on' : undefined}>{x.proof ? <Link className="lk" href={x.proof.h}>{x.proof.t}</Link> : 'Examples on request'}</td>)}</tr>
        </tbody>
      </table></div>
      <p className="pf-fn">Build times are typical ranges. The real timeline depends on the number of pages, your content and the features you need.</p>
    </div>
  </>);
}