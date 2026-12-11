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
              <tr className="other-stock"><th scope="row">1181</th><td>18 days</td><td>7 days</td></tr>
            </tbody>
          </table>
          <div className="stock-decision">
            <div className="cover-track" aria-hidden="true"><i /><i /></div>
            <p>{stage === 0 ? "Stock on hand and supplier delivery times." : "Stock runs out 4 days before delivery."}</p>
            <div className="purchase-order" aria-hidden={stage !== 2}>
              <span>SKU 1180 · Reorder</span><strong>Awaiting approval</strong>
            </div>
          </div>
          <noscript>SKU 1180 has a four-day supply gap. A draft reorder is ready for approval.</noscript>
        </div>
      </section>
    </div>
  );
}

const workflows = [
  ["Reporting", "Sales, fees and refunds sit in separate exports.", "Reconcile orders against fees and refunds by SKU.", "A Monday margin report with exceptions flagged."],
  ["Inventory", "Stock on hand, daily sales and supplier lead times.", "Compare stock cover with the next delivery date.", "A draft reorder for the buyer to approve."],
  ["Suppliers", "Purchase orders and supplier delivery confirmations.", "Match promised dates to open orders and flag delays.", "A follow-up list showing which supplier needs a call today."],
  ["Invoicing", "Supplier invoices and purchase orders.", "Match line items and route discrepancies for review.", "A matched bill ready for approval in Xero."],
];

export function WorkflowPicker() {
  const [active, setActive] = useState(0);
  const [title, input, action, output] = workflows[active];
  return (
    <div className="workflow-picker">
      <div className="workflow-options" style={{ "--choice": active, "--column": active % 2, "--row": Math.floor(active / 2) } as CSSProperties} role="group" aria-label="Choose a bottleneck">
        <span className="choice-marker" aria-hidden="true" />
        {workflows.map(([name], index) => (
          <button key={name} aria-pressed={index === active} aria-controls="workflow-example"
            className="focus-ring" onClick={() => setActive(index)}>{name}</button>
        ))}
      </div>
      <div className="workflow-example" id="workflow-example" aria-live="polite">
        <div key={title} className="example-copy"><h3 className="serif">{title}</h3>
        <dl>{[["Input", input], ["Automation", action], ["Output", output]].map(([label, detail]) => (
          <div key={label}><dt className="mono">{label}</dt><dd>{detail}</dd></div>
        ))}</dl></div>
      </div>
    </div>
  );
}
