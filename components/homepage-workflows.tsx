"use client";

import { useEffect, useState } from "react";

const steps = [
  ["Stock check", "SKU 1180 has 6 days of stock left."],
  ["Supplier check", "Delivery takes 10 days. Stock will run out 4 days before it arrives."],
  ["Approval", "A draft purchase order is ready for your team to review."],
];

export function ReorderDemo() {
  const [stage, setStage] = useState(0);
  const running = stage > 0 && stage < steps.length;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStage(stage + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [stage, running]);

  function run() {
    if (running) return;
    setStage(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? steps.length : 1);
  }

  return (
    <section aria-label="Interactive reorder example" className="reorder-demo">
      <div className="schem-bar"><span>RAMPA / INVENTORY</span><span>Sample workflow</span></div>
      <div className="demo-body">
        <h2>Catch a stockout.</h2>
        <ol aria-live="polite">
          {steps.map(([label, result], i) => (
            <li className={i < stage ? "resolved" : ""} key={label}>
              <span className="mono">0{i + 1} / {label}</span>
              <p>{i < stage ? result : "Awaiting check"}</p>
            </li>
          ))}
        </ol>
        <button className="btn btn-accent focus-ring" onClick={run} aria-disabled={running}>
          {running ? "Checking stock…" : stage ? "Replay example" : "Run reorder example"}
        </button>
      </div>
    </section>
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
      <div className="workflow-options" role="group" aria-label="Choose a bottleneck">
        {workflows.map(([name], index) => (
          <button key={name} aria-pressed={index === active} aria-controls="workflow-example"
            className="focus-ring" onClick={() => setActive(index)}>{name}</button>
        ))}
      </div>
      <div className="workflow-example" id="workflow-example" aria-live="polite">
        <h3 className="serif">{title}</h3>
        <dl>{[["Input", input], ["Automation", action], ["Output", output]].map(([label, detail]) => (
          <div key={label}><dt className="mono">{label}</dt><dd>{detail}</dd></div>
        ))}</dl>
      </div>
    </div>
  );
}
