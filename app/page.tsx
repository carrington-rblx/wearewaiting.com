"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, BadgeCheck, BarChart3, BookOpen, CalendarDays,
  CheckCircle2, ChevronDown, CircleAlert, Clock3, Copy, ExternalLink,
  FileText, Home, Landmark, Menu, Scale, ShieldCheck, Share2, TrendingUp,
  Wallet, X
} from "lucide-react";

const lineItems = [
  { label: "Smart City", amount: 90, note: "Attributed to Section 3 — Community and Urban" },
  { label: "Parks", amount: 30, note: "Attributed to Section 3 — Community and Urban" },
  { label: "Cultural", amount: 20, note: "Attributed to Section 3 — Community and Urban" },
  { label: "Police", amount: 10, note: "Attributed to Section 6 — Electric Grid" },
];

const directives = [
  { id: "001", title: "Directive 001", status: "Source document needed", detail: "Add the signed directive, date, scope, and implementation evidence." },
  { id: "002", title: "Directive 002", status: "Source document needed", detail: "Add the signed directive, date, scope, and implementation evidence." },
  { id: "003", title: "Directive 003", status: "Source document needed", detail: "Add the signed directive, date, scope, and implementation evidence." },
  { id: "004", title: "Directive 004", status: "Source document needed", detail: "Add the signed directive, date, scope, and implementation evidence." },
  { id: "005", title: "Directive 005-2026", status: "Awaiting primary-source verification", detail: "The tracker needs the signed text and transmission receipt before it can publish an official timeline." },
];

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const [homePrice, setHomePrice] = useState(350000);
  const [rate, setRate] = useState(4.5);
  const [principal, setPrincipal] = useState(140000000000);
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalListed = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const interest = useMemo(() => principal * (rate / 100) / 365, [principal, rate]);
  const homes = Math.floor(140000000000 / homePrice);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) await navigator.share({ title: "We Are Waiting — Accountability Tracker", url });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      alert("Page link copied.");
    }
  };

  return (
    <main>
      <div className="independent-bar">
        <div className="container independent-inner">
          <span><ShieldCheck size={14} /> INDEPENDENT PUBLIC-INTEREST PROJECT</span>
          <span className="bar-note">Not an official U.S. government website or agency</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#" className="brand" aria-label="We Are Waiting home">
            <span className="brand-mark"><Scale size={23} /></span>
            <span className="brand-copy"><strong>WE ARE WAITING</strong><small>PUBLIC ACCOUNTABILITY TRACKER</small></span>
          </a>
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button>
          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            <a href="#ledger" onClick={() => setMobileOpen(false)}>The ledger</a>
            <a href="#receipts" onClick={() => setMobileOpen(false)}>The numbers</a>
            <a href="#calculator" onClick={() => setMobileOpen(false)}>Impact calculator</a>
            <a href="#directives" onClick={() => setMobileOpen(false)}>Directives</a>
            <button className="share-button" onClick={share}><Share2 size={15} /> Share tracker</button>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="eyebrow"><span className="pulse" /> PUBLIC RECORD • DOCUMENT-LED TRACKING</div>
          <div className="hero-layout">
            <div className="hero-main">
              <p className="kicker">THE RESCISSION & TAXPAYER ACCOUNTABILITY TRACKER</p>
              <h1>Follow the money.<br /><em>Demand the record.</em></h1>
              <p className="hero-desc">A public-facing place to examine the proposed $140 billion rescission figure, test the arithmetic, and track documented government action as records become available.</p>
              <div className="hero-actions">
                <a className="primary-button" href="#receipts">Examine the numbers <ArrowRight size={17} /></a>
                <a className="text-button" href="#ledger">View public ledger <ArrowDownRight size={16} /></a>
              </div>
            </div>
            <div className="hero-stat-card">
              <div className="stat-top"><span>PROPOSED AMOUNT UNDER REVIEW</span><span className="status-dot" /></div>
              <div className="hero-amount">$140<span>B</span></div>
              <div className="stat-caption">Working figure supplied for review</div>
              <div className="stat-rule" />
              <div className="status-row"><span className="status-label"><Clock3 size={15} /> TRANSMISSION STATUS</span><strong className="pending">NOT VERIFIED</strong></div>
              <div className="status-row"><span className="status-label"><Landmark size={15} /> FORMALLY RESCINDED</span><strong>$0 REPORTED*</strong></div>
              <p className="stat-footnote">*No official action record was supplied for this tracker. This is not confirmation of the current federal status.</p>
            </div>
          </div>
          <div className="hero-bottomline"><span>TRACKING DIRECTIVE 005-2026</span><span>LAST VERIFIED UPDATE: AWAITING SOURCE RECORDS</span><span>INDEPENDENT MONITORING</span></div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <div><BadgeCheck size={18} /><span><strong>Evidence first</strong><small>Primary records required</small></span></div>
          <div><BarChart3 size={18} /><span><strong>Transparent math</strong><small>Assumptions shown openly</small></span></div>
          <div><CalendarDays size={18} /><span><strong>Public ledger</strong><small>Timestamped updates</small></span></div>
          <div><BookOpen size={18} /><span><strong>Open documentation</strong><small>Sources linked when verified</small></span></div>
        </div>
      </section>

      <section className="section" id="receipts">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">01 / THE RECEIPTS</p><h2>Show us the math.</h2></div>
            <p className="section-intro">The working figures below were provided for this project. They are not yet verified against the underlying directive or its cited page references.</p>
          </div>
          <div className="math-alert"><CircleAlert size={19} /><div><strong>Arithmetic discrepancy identified</strong><p>The four listed line items total {money(totalListed)}B, which is {money(totalListed - 140)}B above the proposed $140B headline. The underlying documents are needed to determine whether categories overlap, were duplicated, or were misstated.</p></div></div>
          <div className="receipt-layout">
            <div className="receipt-list">
              {lineItems.map((item, index) => (
                <button key={item.label} className={selected === index ? "receipt-item active" : "receipt-item"} onClick={() => setSelected(index)}>
                  <span className="receipt-index">0{index + 1}</span><span className="receipt-name">{item.label}<small>{item.note}</small></span><strong>${item.amount}B</strong><ChevronDown size={16} className="receipt-chevron" />
                </button>
              ))}
              <div className="receipt-total"><span>SUM OF LISTED ITEMS</span><strong>${totalListed}B</strong></div>
            </div>
            <div className="receipt-detail">
              <div className="detail-label">SELECTED LINE ITEM / 0{selected + 1}</div>
              <div className="detail-amount">${lineItems[selected].amount}B</div>
              <h3>{lineItems[selected].label}</h3>
              <p>{lineItems[selected].note}</p>
              <div className="detail-callout"><FileText size={17} /><span>Document citation pending. Add the directive PDF and exact page/paragraph reference to substantiate this entry.</span></div>
              <div className="detail-meta"><span>VERIFICATION</span><strong>UNVERIFIED WORKING CLAIM</strong></div>
            </div>
          </div>
          <div className="gap-panel">
            <div><span className="gap-label">REPORTED PAGE 9 GAP</span><strong>$67B–$70B</strong><small>Claim supplied for review; source page not yet attached</small></div>
            <div className="gap-explain">This range cannot be independently reproduced from the four line items alone. A page-level reconciliation is required before it can be treated as a verified finding.</div>
          </div>
        </div>
      </section>

      <section className="ledger-section section" id="ledger">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">02 / THE FRIDAY LEDGER</p><h2>Every update. On the record.</h2></div>
            <p className="section-intro">A running history of amounts proposed, transmitted, formally acted upon, and supported by public records.</p>
          </div>
          <div className="ledger-summary">
            <div><span>AMOUNT UNDER REVIEW</span><strong>$140B</strong><small>Working figure · unverified</small></div>
            <div><span>FORMALLY RESCINDED</span><strong className="green">$0</strong><small>No action record supplied</small></div>
            <div><span>EST. DAILY INTEREST</span><strong>—</strong><small>Requires verified rate & method</small></div>
            <div><span>NEXT LEDGER ENTRY</span><strong>FRIDAY</strong><small>Update when evidence is available</small></div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>UPDATE</th><th>AMOUNT REFERRED</th><th>FORMALLY RESCINDED</th><th>DOCUMENTED ACTION</th><th>RECORD</th></tr></thead>
              <tbody><tr><td><strong>Initial tracker setup</strong><small>December 2, 2026</small></td><td>$140,000,000,000*</td><td>$0*</td><td><span className="table-status">AWAITING VERIFICATION</span></td><td><span className="record-pending">Source needed</span></td></tr></tbody>
            </table>
          </div>
          <p className="table-note">*Values are project-supplied working figures, not independently verified official totals. The date above is the tracker setup date, not a claimed transmission date.</p>
        </div>
      </section>

      <section className="section calculator-section" id="calculator">
        <div className="container calculator-grid">
          <div>
            <p className="section-kicker">03 / PUT IT IN PERSPECTIVE</p>
            <h2>What could<br />$140 billion mean?</h2>
            <p className="section-intro left">Explore illustrative comparisons. Change the assumptions to see how sensitive the estimates are. These are not policy forecasts, appropriations, or official cost estimates.</p>
            <div className="assumption-note"><CircleAlert size={16} /><span>Every estimate depends on the assumptions you choose. Actual costs vary by location, eligibility, financing, and program design.</span></div>
          </div>
          <div className="calculator-card">
            <div className="calc-card-head"><span><Wallet size={17} /> STARTER-HOME EQUIVALENT</span><span className="calc-tag">ILLUSTRATIVE</span></div>
            <div className="calc-big">{homes.toLocaleString("en-US")}<small> homes</small></div>
            <p className="calc-description">At a hypothetical cost of {money(homePrice)} per home, $140 billion equals this many home-cost equivalents—not a claim that this number of homes could actually be delivered.</p>
            <label className="range-label" htmlFor="home-price"><span>Assumed home cost</span><strong>{money(homePrice)}</strong></label>
            <input id="home-price" type="range" min="150000" max="600000" step="10000" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} />
            <div className="range-ends"><span>$150,000</span><span>$600,000</span></div>
            <div className="calc-divider" />
            <div className="calc-card-head"><span><TrendingUp size={17} /> ILLUSTRATIVE DAILY INTEREST</span></div>
            <div className="interest-result">{money(interest)}<small> / day</small></div>
            <p className="calc-description">Simple-interest illustration on the selected principal at a hypothetical annual rate. Not a calculation of actual federal borrowing costs or savings.</p>
            <label className="range-label" htmlFor="rate"><span>Assumed annual rate</span><strong>{rate.toFixed(2)}%</strong></label>
            <input id="rate" type="range" min="0" max="8" step="0.25" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
            <div className="range-ends"><span>0%</span><span>8%</span></div>
            <label className="principal-label" htmlFor="principal">Principal used in calculation</label>
            <select id="principal" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))}>
              <option value={140000000000}>$140 billion working figure</option>
              <option value={46700000000000}>$46.7 trillion illustrative debt figure</option>
            </select>
          </div>
        </div>
      </section>

      <section className="section directives-section" id="directives">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">04 / DIRECTIVES 001–005</p><h2>The command archive.</h2></div>
            <p className="section-intro">A document library is only as useful as its source trail. Each directive needs a signed copy, publication date, and evidence of implementation.</p>
          </div>
          <div className="directive-grid">
            {directives.map((d) => <article className="directive-card" key={d.id}>
              <div className="directive-top"><span>DIRECTIVE / {d.id}</span><FileText size={18} /></div>
              <h3>{d.title}</h3>
              <p>{d.detail}</p>
              <div className="directive-status"><span className="status-mini" />{d.status}</div>
              <span className="directive-link disabled">PDF / EVIDENCE NOT PROVIDED <ArrowRight size={14} /></span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section map-section" id="compliance">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">05 / LOCAL IMPLEMENTATION</p><h2>Permit compliance, city by city.</h2></div>
            <p className="section-intro">The proposed 10-day permit rule needs a defined start date, covered permit type, and city-level source records before any jurisdiction can be labeled compliant or non-compliant.</p>
          </div>
          <div className="map-placeholder">
            <div className="map-icon"><Landmark size={30} /></div>
            <h3>Jurisdiction data not yet published</h3>
            <p>No verified city submissions, permit timestamps, or source dataset have been provided. This map will populate when evidence can be cited.</p>
            <div className="map-legend"><span><i className="legend-green" /> Verified compliance</span><span><i className="legend-amber" /> Review in progress</span><span><i className="legend-gray" /> No data submitted</span></div>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner"><div><p className="section-kicker">PUBLIC ACCOUNTABILITY REQUIRES PUBLIC RECORDS</p><h2>Bring the documents.<br /><em>We’ll track the facts.</em></h2></div><a href="mailto:records@wearewaiting.com?subject=Source%20document%20submission" className="primary-button">Submit source records <ArrowRight size={17} /></a></div>
      </section>

      <footer className="footer">
        <div className="container footer-top">
          <a href="#" className="brand footer-brand"><span className="brand-mark"><Scale size={22} /></span><span className="brand-copy"><strong>WE ARE WAITING</strong><small>PUBLIC ACCOUNTABILITY TRACKER</small></span></a>
          <div className="footer-disclaimer"><strong>Independent project. Not a government website.</strong><p>This website is not affiliated with or endorsed by the U.S. Department of Housing and Urban Development, the White House, Congress, or any federal agency. Figures and statements marked as working claims require independent verification against primary sources.</p></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 WE ARE WAITING</span><span>DOCUMENT THE CLAIM. VERIFY THE NUMBER. UPDATE THE RECORD.</span><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
