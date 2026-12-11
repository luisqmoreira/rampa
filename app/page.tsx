import { ReorderDemo, WorkflowPicker } from "@/components/homepage-workflows";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import type { ReactNode } from "react";

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.eu/luisqm/15min";

const tools = [
  "SHOPIFY",
  "AMAZON",
  "XERO",
  "QUICKBOOKS",
  "AIRTABLE",
  "NOTION",
  "SLACK",
  "MAKE",
  "ZAPIER",
  "G. SHEETS",
  "HUBSPOT",
  "+ 40 MORE",
];

const stats = [
  ["137", "+", "Workflows shipped"],
  ["22", "hrs", "Median weekly time saved per client"],
  ["£1.4", "m", "Stockouts & over-orders prevented in 2025"],
  ["11", "days", "Average from audit to first system live"],
];

const industries = [
  {
    no: "USE / 01",
    title: "Marketplace sellers",
    tags: ["AMAZON", "EBAY", "TIKTOK", "FBA"],
    copy: "Reorder engines, FBA replenishment, refund/return reconciliation, real-time SKU margin after fees & ads.",
  },
  {
    no: "USE / 02",
    title: "E-commerce & D2C brands",
    tags: ["SHOPIFY", "KLAVIYO", "3PL", "META ADS"],
    copy: "Daily P&L by product, contribution margin after CAC, 3PL invoice auditing, ops-side of subscriptions.",
  },
  {
    no: "USE / 03",
    title: "Construction & property",
    tags: ["XERO", "PROCORE", "BUILDERTREND"],
    copy: "Job-cost dashboards, subcontractor compliance tracking, snagging workflows, quote-to-invoice timelines.",
  },
  {
    no: "USE / 04",
    title: "Field & service businesses",
    tags: ["JOBBER", "SERVICEM8", "SLACK"],
    copy: "Dispatch alerts, route adherence, recurring-service reminders, customer comms that don't slip.",
  },
  {
    no: "USE / 05",
    title: "Wholesale & distribution",
    tags: ["EDI", "NETSUITE", "BRIGHTPEARL"],
    copy: "Order-to-cash automation, customer-specific pricing, backorder visibility, supplier KPI dashboards.",
  },
];

const processSteps = [
  {
    time: "~ Week 0",
    no: "01",
    title: "Workflow audit",
    desc: "A working session, not a sales call. We map the actual flow of orders, money, and decisions through your business - and find the friction.",
    points: ["60 mins · free", "Audit doc · yours to keep", "Top 5 bottlenecks ranked"],
  },
  {
    time: "Wk 01-02",
    no: "02",
    title: "Automation blueprint",
    desc: "A short, practical plan: what we'd build, in what order, and what each piece is worth in hours, errors, or cash. Fixed price, no surprises.",
    points: ["Scope & sequencing", "Fixed quote", "Tool stack decisions"],
  },
  {
    time: "Wk 02 ->",
    no: "03",
    title: "Build & operate",
    desc: "We ship the first system in two weeks, then iterate. Optional ongoing operate & refine retainer for the businesses that want us as their ops backbone.",
    points: ["First system live · day 11", "Documented & handed over", "Optional refine retainer"],
  },
];

const outcomes = [
  ["-83", "%", "time spent assembling weekly reports"],
  ["+1", "day", "earlier warning on margin, stock, and cash drift"],
  ["-71", "%", "spreadsheet errors caught in production"],
  ["0", "", "supplier follow-ups the founder personally has to send"],
  ["3.4", "x", "faster month-end close, with reconciled numbers"],
  ["11", "days", "from first call to first system running in production"],
];

const checklist = [
  "Reorder formula that survives lead-time chaos",
  "Three-step refund & loss reconciliation",
  "The FBA fee audit most sellers never run",
  "Margin-after-ads dashboard recipe",
  "A pre-Q4 readiness checklist",
];

export default function Home() {
  return (
    <>
      <Marquee />
      <Nav />
      <main>
        <header className="hero" id="top">
          <div className="wrap">
            <div className="meta-row">
              <div className="meta-tag">
                <span>Operator-led automation</span>
                <span className="bar" />
                <span>Est. 2023 · UK</span>
              </div>
            </div>

            <div className="hero-grid">
              <div>
                <h1 className="hero-h">
                  Stop running your business from <span className="acc">spreadsheets</span>.
                  <br />
                  <em>Start running it on systems.</em>
                </h1>
                <p className="hero-sub">
                  We automate reporting, supplier follow-ups and reorders for teams that have outgrown their spreadsheets.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-accent focus-ring" href={bookingUrl}>
                    Book a free workflow audit
                    <Arrow />
                  </a>
                  <a className="btn btn-ghost focus-ring" href="#contact">
                    Tell us what to automate
                    <Arrow />
                  </a>
                </div>

              </div>
              <ReorderDemo />
            </div>
          </div>
        </header>

        <section className="field-result" aria-label="Client result">
          <div className="wrap">
            <MetaTag num="Field note" label="D2C cosmetics · 14 staff" />
            <h2 aria-label="Weekly admin fell from 37 hours to 6 hours"><span>37 hours</span> <i aria-hidden="true">→</i> <em>6 hours</em></h2>
            <p className="result-caption">Weekly time spent on operations admin</p>
            <p>Quarterly stockouts fell from 11 to 1.</p>
            <details>
              <summary>Read the founder’s account</summary>
                <blockquote className="quote mt-6">
                  &quot;They didn&apos;t try to sell us a platform. They sat with our ops manager for two days, watched her actually
                  work, and shipped a reorder system that&apos;s saved us three stockouts already.&quot;
                </blockquote>
                <div className="qmeta">
                  <div className="qavatar">JK</div>
                  <div>
                    <div className="qname">Jess K.</div>
                    <div className="qrole">Founder · skincare brand · £2.4m ARR</div>
                  </div>
                </div>
            </details>
          </div>
        </section>

        <section className="pb-0">
          <div className="wrap pb-4 pt-8">
            <MetaTag num="02 / 08" label="Tools we already speak fluently" />
          </div>
          <div className="logos">
            {tools.map((tool) => (
              <div className="logo-cell" key={tool}>
                {tool}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[var(--paper)]">
          <div className="stats">
            {stats.map(([value, unit, label]) => (
              <div className="stat" key={label}>
                <div className="v tnum">
                  {value}
                  <sup>{unit}</sup>
                </div>
                <div className="l">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec" id="what">
          <div className="wrap" id="problem">
            <SectionHead num="03 / 08" eyebrow="What we build"
              title="Where does work get stuck?"
              lede="Choose a bottleneck to see what comes in, what the system handles and what reaches your team." />
            <WorkflowPicker />
          </div>
        </section>

        <section className="sec" id="industries">
          <div className="wrap">
            <SectionHead
              num="04 / 08"
              eyebrow="Where we're sharpest"
              title={
                <>
                  Operationally heavy SMEs.
                  <br />
                  Not a vertical, a <em>shape</em>.
                </>
              }
              lede="We do our best work where physical things, money, and people meet - businesses with real inventory, real suppliers, real margin. We're not picky about the industry; we're picky about the mess. If your ops live in spreadsheets and threads, we can help."
            />
            <div className="inds">
              {industries.map((industry) => (
                <article className="ind" key={industry.no}>
                  <div>
                    <div className="ind-no">{industry.no}</div>
                    <h3 className="ind-title">{industry.title}</h3>
                    <div className="ind-stack">
                      {industry.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <p className="ind-foot">{industry.copy}</p>
                </article>
              ))}
              <article className="ind dark">
                <div>
                  <div className="ind-no">USE / 06</div>
                  <h3 className="ind-title">Something else?</h3>
                </div>
                <p className="ind-foot">
                  If you have spreadsheets, suppliers, and a bottleneck - we&apos;ve probably seen a version of it. Tell us the
                  mess.
                  <a className="mt-4 block font-mono text-xs uppercase tracking-wider text-[var(--accent)]" href="#contact">
                    -&gt; Describe your workflow
                  </a>
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="sec" id="process">
          <div className="wrap">
            <SectionHead
              num="05 / 08"
              eyebrow="Process"
              title={
                <>
                  Three steps. No deck-ware,
                  <br />
                  no six-month discovery.
                </>
              }
              lede="We start with a free 60-minute audit, write you a blueprint you can keep regardless of whether we work together, then build, hand over, and stay close enough to refine as the business changes."
            />
            <div className="process">
              {processSteps.map((step) => (
                <article className="ps" key={step.no}>
                  <div className="ps-time">{step.time}</div>
                  <div className="ps-no">{step.no}</div>
                  <h3 className="ps-title">{step.title}</h3>
                  <p className="ps-desc">{step.desc}</p>
                  <ul className="ps-list">
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="outcomes">
          <div className="wrap">
            <SectionHead
              num="06 / 08"
              eyebrow="What changes"
              title={
                <>
                  Less manual labour.
                  <br />
                  Earlier, sharper visibility.
                </>
              }
              lede="These aren't claims - they're the median outcomes across our last twelve engagements, six months in. Some clients clear them comfortably; some need longer. Either way, you'll know which by the end of the audit."
            />
            <div className="outcomes">
              {outcomes.map(([value, unit, label]) => (
                <div className="outcome" key={label}>
                  <div className="out-num tnum">
                    {value}
                    {unit ? <span className="unit">{unit}</span> : null}
                  </div>
                  <div className="out-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="resources">
          <div className="wrap">
            <div className="lead">
              <div>
                <span className="badge acc">Free · PDF · 14pp</span>
                <h3>5 workflows every Amazon seller should review before Q4.</h3>
                <p className="lp">
                  A working operator&apos;s checklist - the exact reorder maths, refund-reconciliation pattern, and FBA fee-audit
                  query we run for our marketplace clients before peak. Built by someone who&apos;s actually shipped on FBA, not a
                  content team.
                </p>
                <ul className="lead-checks">
                  {checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mono mt-6 text-xs uppercase text-[#73716a]">
                  No form here -{" "}
                  <a className="text-[var(--accent)] underline" href={bookingUrl}>
                    book a 60-min audit
                  </a>{" "}
                  or{" "}
                  <a className="text-[var(--accent)] underline" href="#contact">
                    send the bottleneck
                  </a>
                  .
                </p>
              </div>
              <div className="lead-toc">
                <h4>Inside the checklist</h4>
                <ol>
                  {[
                    ["01", "Reorder maths under chaos", "p. 02"],
                    ["02", "Refund & loss reconciliation", "p. 04"],
                    ["03", "FBA fee audit (the SQL)", "p. 06"],
                    ["04", "Margin after ads & returns", "p. 09"],
                    ["05", "Q4 readiness checklist", "p. 12"],
                  ].map(([n, t, p]) => (
                    <li key={n}>
                      <span className="n">{n}</span>
                      <span className="t">{t}</span>
                      <span className="p">{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="contact">
          <div className="wrap">
            <div className="sec-eyebrow mb-6">
              <span className="num">08 / 08</span>
              <span className="bar" />
              <span>Get in touch</span>
            </div>
            <div className="contact">
              <div>
                <h2 className="contact-h">
                  Tell us where the
                  <br />
                  <em>spreadsheet ends</em>
                  <br />
                  and the mess begins.
                </h2>
                <p className="contact-sub">
                  Two equally good ways in: book a 60-minute audit, or send us a single bottleneck and we&apos;ll come back with
                  what a system would look like. Either is free.
                </p>
                <div className="contact-channels">
                  <a className="channel" href={bookingUrl}>
                    <span className="ch-mode">01 · Book</span>
                    <span className="ch-name">60-minute workflow audit</span>
                    <span className="ch-cta">-&gt; Pick a slot</span>
                  </a>
                  <a className="channel" href="mailto:hello@rampalabs.com">
                    <span className="ch-mode">02 · Email</span>
                    <span className="ch-name">hello@rampalabs.com</span>
                    <span className="ch-cta">-&gt; Compose</span>
                  </a>
                  <div className="channel">
                    <span className="ch-mode">Hours</span>
                    <span className="ch-name">Mon-Fri · 09:00-18:00 GMT · 24h reply</span>
                    <span className="ch-cta inline-flex items-center gap-2">
                      <span className="pulse" />
                      OPEN
                    </span>
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((i) => (
          <span key={i}>
            <b>RAMPA LABS</b>
            <span>FREE WORKFLOW AUDITS</span>
            <span>AMAZON REORDER ENGINE V2</span>
            <span>CASE STUDY · D2C COSMETICS - 31HRS / WEEK SAVED</span>
            <b>RAMPA LABS</b>
            <span>FREE WORKFLOW AUDITS</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Nav() {
  return (
    <nav className="top-nav">
      <div className="wrap top-nav-row">
        <a className="brand focus-ring" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          <span>Rampa Labs</span>
        </a>
        <div className="nav-links" aria-label="Main navigation">
          <a href="#what">What we build</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <a href="#resources">Resources</a>
          <a className="nav-cta focus-ring" href={bookingUrl}>
            <span className="dot" />
            Book audit
          </a>
        </div>
      </div>
    </nav>
  );
}

function MetaTag({ num, label }: { num: string; label: string }) {
  return (
    <div className="meta-tag">
      <span className="num">{num}</span>
      <span className="bar" />
      <span>{label}</span>
    </div>
  );
}

function SectionHead({
  num,
  eyebrow,
  title,
  lede,
}: {
  num: string;
  eyebrow: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <div className="sec-head">
      <div>
        <div className="sec-eyebrow">
          <span className="num">{num}</span>
          <span className="bar" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="sec-title">{title}</h2>
      </div>
      <p className="sec-lede">{lede}</p>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
