import Link from 'next/link';
import { Chips } from '@/components/Bits';
import { CASES } from '@/lib/data';
import { SV_FEATURED } from '@/lib/services';
const ext = { target: '_blank', rel: 'noopener noreferrer' };
export default function FeaturedWork() {
  return (<div className="fwl">{SV_FEATURED.map(([id, sid, st], i) => {
    const c = CASES.find(x => x.id === id); if (!c) return null;
    return (<article key={id} className={'fw' + (i % 2 ? ' rev' : '')}>
      <div className="fwv" data-r>
        <div className="win">
          <div className="wh"><a className="fwu" href={'https://' + c.u} {...ext}>{c.u} ↗</a><i /><i /><i /></div>
          <img className="fws" src={c.shot} alt={`${c.n} website, home page`} width="1600" height="781" loading="lazy" decoding="async" />
        </div>
        {c.shotM && <img className="fwm" src={c.shotM} alt={`${c.n} on a phone`} width="261" height="546" loading="lazy" decoding="async" />}
      </div>
      <div className="fwt" data-r style={{ '--d': 1 }}>
        <span className="eb">{String(i + 1).padStart(2, '0')} · {c.k}</span>
        <h3>{c.n}</h3>
        <p className="mu">{c.ctx}</p>
        <p className="fwr"><span>Role</span>{c.role}</p>
        <h4>What I built</h4>
        <ul className="bl">{c.sol.slice(0, 3).map(x => <li key={x}>{x}</li>)}</ul>
        <p className="fwk"><b>Result</b>{c.out[0]}</p>
        <Chips a={c.stack.slice(0, 5)} />
        <div className="row">
          <Link className="btn p" href={'/projects#' + c.id}>Read case study</Link>
          <a className="btn" href={'https://' + c.u} {...ext}>Visit live site ↗</a>
        </div>
        <p className="fwsv">Service behind it: <a className="lk" href={'#' + sid}>{st} →</a></p>
      </div>
    </article>);
  })}</div>);
}