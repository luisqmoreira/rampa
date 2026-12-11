"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const stageTitles = ["Inventory sheet", "Stock cover check", "Draft purchase order"];

export function ReorderDemo() {
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const container = track.current;
    const sheet = panel.current;
    if (!container || !sheet) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function measure() {
      frame = 0;
      if (!container || !sheet) return;
      if (motion.matches) {
        setStage(2);
        return;
      }
      const pin = parseFloat(getComputedStyle(sheet).top);
      const travel = container.offsetHeight - sheet.offsetHeight;
      const fraction = (pin - container.getBoundingClientRect().top) / Math.max(1, travel);
      setStage(fraction >= 0.69 ? 2 : fraction >= 0.16 ? 1 : 0);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    observer.observe(sheet);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className="inventory-track" ref={track}>
      <section className="reorder-demo" data-stage={stage} ref={panel} aria-label="Sample inventory workflow">
        <div className="schem-bar"><span>RAMPA / INVENTORY</span><span>Sample workflow</span></div>
        <div className="demo-body">
          <div className="demo-heading"><h2>{stageTitles[stage]}</h2><span className="mono">0{stage + 1}/03</span></div>
          <table className="stock-sheet">
            <thead><tr><th scope="col">SKU</th><th scope="col">Stock cover</th><th scope="col">Lead time</th></tr></thead>
            <tbody>
              <tr className="other-stock"><th scope="row">1179</th><td>24 days</td><td>8 days</td></tr>
              <tr className="selected-stock"><th scope="row">1180</th><td><span>6 days</span></td><td>10 days</td></tr>
              {stage > 0 && (
                <tr className="expanded-stock"><td colSpan={3}>
                  <figure className="stock-calendar">
                    <figcaption><span>Days of cover</span><strong>4-day gap</strong></figcaption>
                    <div className="calendar-days" aria-hidden="true">
                      {Array.from({ length: 10 }, (_, i) => <span key={i} className={i >= 6 ? "gap-day" : ""}>{i + 1}</span>)}
                    </div>
                    <div className="calendar-key"><span>Covered · 1–6</span><span>Gap · 7–10</span></div>
                    <p className="delivery-mark">↑ Delivery · end of day 10</p>
                  </figure>
                  {stage === 2 && <div className="order-slip"><span>Draft PO · SKU 1180</span><strong>Review order</strong></div>}
                </td></tr>
              )}
              <tr className="other-stock"><th scope="row">1181</th><td>18 days</td><td>7 days</td></tr>
            </tbody>
          </table>
          <noscript>SKU 1180 has a four-day supply gap. A draft reorder is ready for approval.</noscript>
        </div>
      </section>
    </div>
  );
}

const workflows = [
  {
    name: "Reporting", title: "Monday margin report",
    summary: "Orders, fees and refunds reconciled by sales channel.",
    output: <table className="sample-table"><thead><tr><th>Channel</th><th>Margin</th><th>vs last week</th></tr></thead>
      <tbody><tr><th>Shopify</th><td>32.1%</td><td>+1.2 pts</td></tr>
        <tr><th>Amazon</th><td>21.4%</td><td><mark>−3.8 pts</mark></td></tr></tbody></table>,
    note: "Exception: higher fulfilment fees on Amazon."
  },
  {
    name: "Inventory", title: "Purchase order draft",
    summary: "Stock cover checked against the supplier’s lead time.",
    output: <dl className="sample-facts"><div><dt>Item</dt><dd>SKU 1180</dd></div>
      <div><dt>Reorder quantity</dt><dd>120 units</dd></div><div><dt>Status</dt><dd><mark>Buyer review</mark></dd></div></dl>,
    note: "6 days of stock on hand. Supplier delivery takes 10 days."
  },
  {
    name: "Suppliers", title: "Delivery follow-up",
    summary: "An open purchase order has passed its promised delivery date.",
    output: <div className="sample-message"><p className="mono">PO 3041 · <mark>2 days overdue</mark></p>
      <p><strong>Email draft</strong></p><p>Hi Alex, we’re still waiting for PO 3041. Could you confirm the dispatch date and send the tracking reference?</p></div>,
    note: "Prepared for the purchasing team to review and send."
  },
  {
    name: "Invoicing", title: "Invoice match",
    summary: "Invoice 208 matched against purchase order 3041.",
    output: <table className="sample-table"><thead><tr><th>Line item</th><th>Ordered</th><th>Billed</th></tr></thead>
      <tbody><tr><th>Goods</th><td>£480</td><td>£480</td></tr>
        <tr><th>Freight</th><td>£20</td><td><mark>£35</mark></td></tr></tbody></table>,
    note: "£15 freight variance flagged before payment approval."
  },
];

export function WorkflowPicker() {
  const [active, setActive] = useState(0);
  const example = workflows[active];
  return (
    <div className="workflow-picker">
      <div className="workflow-options" style={{ "--choice": active, "--column": active % 2, "--row": Math.floor(active / 2) } as CSSProperties} role="group" aria-label="Choose a bottleneck">
        <span className="choice-marker" aria-hidden="true" />
        {workflows.map(({ name }, index) => (
          <button key={name} aria-pressed={index === active} aria-controls="workflow-example"
            className="focus-ring" onClick={() => setActive(index)}>{name}</button>
        ))}
      </div>
      <div className="workflow-example" id="workflow-example" aria-live="polite">
        <div key={example.name} className="example-copy">
          <span className="sample-label mono">Sample output</span>
          <h3 className="serif">{example.title}</h3>
          <p>{example.summary}</p>
          {example.output}
          <p className="sample-note">{example.note}</p>
        </div>
      </div>
    </div>
  );
}
