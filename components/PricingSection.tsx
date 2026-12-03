"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

type Cycle = "project" | "retainer";

// Dummy rates for the preview — replace with real quotes before publishing.
const rates = {
  sprint: { project: "$4,500", retainer: "$3,000" },
  team: { project: "$8,000", retainer: "$6,000" },
};

const plans = [
  {
    name: "discovery",
    tagline: "get a read on your idea.",
    subtag: "best for first conversations",
    price: { project: "$0", retainer: "$0" },
    note: { project: "30 minutes, no card needed", retainer: "30 minutes, no card needed" },
    cta: "book a call",
    after: "",
    featured: false,
    bold: false,
    features: [
      "30 minutes, no commitment",
      "a rough scope and timeline",
      "stack and architecture advice",
      "an honest yes or no",
      "no pitch deck theatre",
    ],
  },
  {
    name: "launch sprint",
    tagline: "one idea, shipped.",
    subtag: "best for mvps and internal tools",
    price: { project: rates.sprint.project, retainer: `${rates.sprint.retainer}/mo` },
    note: { project: "starting at, scoped up front", retainer: "starting at, per month, pause anytime" },
    cta: "start a project",
    after: "discovery",
    featured: true,
    bold: false,
    features: [
      "a 4–8 week focused build",
      "web app, agent, or rag pilot",
      "design and engineering included",
      "weekly demos and one owner",
      "deployed to production",
    ],
  },
  {
    name: "embedded team",
    tagline: "your team, extended.",
    subtag: "best for ongoing work",
    price: { project: rates.team.project, retainer: `${rates.team.retainer}/mo` },
    note: { project: "starting at, quoted after discovery", retainer: "starting at, per month, no lock-in" },
    cta: "talk to us",
    after: "launch sprint",
    featured: false,
    bold: true,
    features: [
      "iterations that keep shipping",
      "maintenance after launch",
      "priority you can change",
      "handover to your team anytime",
      "one team across web and ai",
    ],
  },
];

function AnimatedPrice({ value, cycle }: { value: string; cycle: Cycle }) {
  return (
    <span className="pr-price-row" role="img" aria-label={value}>
      <span className="pr-price-slot" aria-hidden="true">
        {value.split("").map((char, i) => (
          <span className="pr-price-col" key={`${cycle}-${i}`}>
            <span className="pr-price-char" style={{ animationDelay: `${i * 30}ms` }}>{char}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

export default function PricingSection() {
  const [cycle, setCycle] = useState<Cycle>("project");

  return (
    <section className="pr sec-dim reveal" id="pr" style={{ top: 4730 }} aria-label="Pricing — Zokoza engagements">
      <div className="pricing-sky" aria-hidden="true" />
      <div className="pr-sky-overlay" aria-hidden="true" />
      <div className="pr-parallax">
        <div className="pr-header">
          <span className="pr-plabel">engagements</span>
          <h2 className="pr-title">build with zokoza, your way</h2>
          <p className="pr-sub">clear scope, honest numbers, no surprises.</p>
        </div>

        <div className="pr-toggle" role="group" aria-label="Engagement type">
          <button className={`pr-seg pr-seg-project${cycle === "project" ? " on" : ""}`} type="button" aria-pressed={cycle === "project"} onClick={() => setCycle("project")}>
            {cycle === "project" && <span className="pr-seg-pill" aria-hidden="true" />}
            <span className="pr-seg-label">project</span>
            {cycle === "project" && <span className="pr-chip" aria-hidden="true">fixed scope</span>}
          </button>
          <button className={`pr-seg pr-seg-retainer${cycle === "retainer" ? " on" : ""}`} type="button" aria-pressed={cycle === "retainer"} onClick={() => setCycle("retainer")}>
            {cycle === "retainer" && <span className="pr-seg-pill" aria-hidden="true" />}
            <span className="pr-seg-label">retainer</span>
            {cycle === "retainer" && <span className="pr-chip" aria-hidden="true">no lock-in</span>}
          </button>
        </div>

        <div className="pr-caps" aria-hidden="true">
          <span className="pr-cap pr-cap-web">web</span>
          <span className="pr-cap pr-cap-apps">apps</span>
          <span className="pr-cap pr-cap-agents">ai agents</span>
          <span className="pr-cap pr-cap-rag">rag</span>
        </div>

        <div className="pr-cards">
          {plans.map((plan) => (
            <div className={`pr-card reveal${plan.featured ? " pr-card-pro" : ""}${plan.bold ? " pr-card-max" : ""}`} key={plan.name}>
              {plan.featured && <span className="pr-badge">popular</span>}
              <div className="pr-card-bar">
                <span className="dots" aria-hidden="true">
                  <img src="/assets/win-close.png" alt="" />
                  <img src="/assets/win-min.png" alt="" />
                  <img src="/assets/win-zoom.png" alt="" />
                </span>
              </div>
              <div className="pr-card-body">
                <div className="pr-card-head"><h3 className="pr-card-title">{plan.name}</h3></div>
                <div className="pr-card-tag">
                  <p className="pr-card-tagline">{plan.tagline}</p>
                  <p className="pr-card-subtag">{plan.subtag}</p>
                </div>
                <div className="pr-divider" />
                <div className="pr-price-block">
                  <AnimatedPrice value={plan.price[cycle]} cycle={cycle} />
                  <p className="pr-price-note">{plan.note[cycle]}</p>
                  <a className={`pr-cta${plan.featured ? " pr-cta--blue" : ""}`} href="mailto:hello@zokoza.com">{plan.cta}</a>
                </div>
                <div className="pr-divider" />
                <div className="pr-inc">
                  <p className="pr-inc-label">{plan.after ? `everything in ${plan.after}, plus` : "includes"}</p>
                  {plan.features.map((feature) => (
                    <div className="pr-inc-row" key={feature}>
                      <img className="pr-inc-check" src="/assets/pr-check.svg" alt="" />
                      <span className="pr-inc-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <img className="pr-cap-sticker" src="/assets/pr-cap.png" alt="" aria-hidden="true" />
        <img className="pr-nocap" src="/assets/pr-nocap.svg" alt="" aria-hidden="true" />

        <div className="pr-builder-wrap">
          <div className="pr-builder">
            <div className="pr-builder-bar">
              <span className="dots" aria-hidden="true">
                <img src="/assets/win-close.png" alt="" />
                <img src="/assets/win-min.png" alt="" />
                <img src="/assets/win-zoom.png" alt="" />
              </span>
            </div>
            <div className="pr-builder-panel">
              <div className="pr-builder-row">
                <div className="pr-builder-copy">
                  <h3 className="pr-builder-title">&lt; not sure where to start &gt;<span className="pr-builder-caret" aria-hidden="true" /></h3>
                  <p className="pr-builder-sub">send a rough brief. we&apos;ll turn it into a scope, a timeline, and a number you can plan around.</p>
                </div>
                <a className="pr-builder-btn" href="mailto:hello@zokoza.com?subject=Project%20brief">send a brief</a>
              </div>
            </div>
          </div>
          <img className="pr-builder-ship" src="/assets/pr-justshipit.png" alt="" aria-hidden="true" />
          <img className="pr-builder-octocat" src="/assets/pr-octocat.svg" alt="" aria-hidden="true" />
          <img className="pr-builder-robot" src="/assets/pr-robot.svg" alt="" aria-hidden="true" />
          <p className="pr-builder-foot">* no commitment, no sales sequence.</p>
        </div>
      </div>
    </section>
  );
}
