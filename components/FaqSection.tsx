"use client";

import { useState } from "react";

const faqs = [
  { q: "what does zokoza do?", a: "we're a software studio building web apps, AI agents, and RAG systems for teams who want to ship, not just experiment." },
  { q: "what kind of projects do you take?", a: "dashboards, internal tools, customer-facing apps, knowledge retrieval, and agent workflows — from first prototype to production." },
  { q: "do you only build AI products?", a: "no. AI is our focus, but we also build the web and mobile layer around it, including the unglamorous parts that make it reliable." },
  { q: "how does a project start?", a: "a short discovery session, aligned scope and success criteria, then a proposal before any work begins." },
  { q: "how long does it usually take?", a: "an MVP typically runs 4–8 weeks; a full production build takes 8–16 weeks, depending on integrations and data." },
  { q: "can you work with our existing stack and team?", a: "yes. we work in your repo and your process, then leave the code, docs, and handover with your team." },
  { q: "who owns the code and the data?", a: "you do. deliverables land in your repositories and accounts, with no lock-in on our side." },
  { q: "how do you handle data in AI and RAG work?", a: "client data stays in the client's environment and is never used to train shared models. access is scoped to the project." },
  { q: "do you support the product after launch?", a: "yes. we offer iteration and maintenance retainers, or a clean handover if your team wants to take over." },
  { q: "how do we get started?", a: "send a short brief to hello@zokoza.com. we'll reply with questions, a rough scope, and a call." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq sec-dim reveal" style={{ top: 5972 }} aria-label="Frequently asked questions">
      <div className="faq-topline" aria-hidden="true" />
      <span className="faq-plabel eyebrow">faq</span>
      <h2 className="faq-title">frequently asked questions</h2>
      <p className="faq-sub">the things teams usually ask before we start working together.</p>

      <div className="faq-list">
        {faqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div className={`faq-item${open ? " open" : ""}`} key={faq.q}>
              <button
                type="button"
                className="faq-row"
                aria-expanded={open}
                aria-controls={`faq-a-${index}`}
                style={{ width: "100%", textAlign: "left" }}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className="faq-text">
                  <span className="faq-q">{faq.q}</span>
                  <span className="faq-a-wrap" id={`faq-a-${index}`}>
                    <span className="faq-a-clip">
                      <span className="faq-a">{faq.a}</span>
                    </span>
                  </span>
                </span>
                <svg className="faq-icon" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 3.5V16.5M3.5 10H16.5" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>

      <video className="faq-gif" src="/assets/faq-office.mp4" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
    </section>
  );
}
