"use client";
/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import { useState } from "react";
import { BatteryIcon } from "./Icons";

const links = [
  { label: "work", href: "#work" },
  { label: "studio", href: "#dream" },
  { label: "proof", href: "#trust" },
  { label: "pricing", href: "#pr" },
  { label: "contact", href: "mailto:hello@zokoza.com?subject=Start%20a%20project" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="menubar">
      <div className="menubar-row">
        <nav className="left" aria-label="Main navigation">
          <div className="menu-items">
            <a href="#top" className="nav-brand">zokoza</a>
            {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
          </div>
        </nav>

        <a className="logo-link" href="#top" aria-label="Zokoza — back to top">
          <span className="brand-mark">
            <Image className="brand-mark-inner" src="/zokoza-mark.png" alt="" width={29} height={35} priority />
          </span>
        </a>

        <div className="right">
          <div className="status" aria-hidden="true">
            <span className="status-item"><img className="ic" src="/assets/nav-wifi.svg" alt="" /></span>
            <span className="status-item"><img className="ic" src="/assets/nav-headphones.svg" alt="" /></span>
            <span className="status-item"><img className="ic" src="/assets/nav-bluetooth.svg" alt="" /></span>
            <span className="status-item"><BatteryIcon className="battery-img" /></span>
            <span className="status-item">
              <img className="ic" src="/assets/status-nowplaying.avif" alt="" />
            </span>
            <span className="status-item playing">
              <span className="status-bars">
                <i style={{ height: 10 }} /><i style={{ height: 14 }} /><i style={{ height: 8 }} /><i style={{ height: 13 }} /><i style={{ height: 11 }} />
              </span>
            </span>
            <span className="status-item"><img className="ic" src="/assets/status-headphones.svg" alt="" /></span>
            <span className="time">6:53 PM</span>
          </div>
          <a className="getclicky" href="mailto:hello@zokoza.com?subject=Start%20a%20project"><b>start a project</b></a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <img src="/assets/nav-control-center.png" alt="" style={{ width: 16, height: 16, objectFit: "contain" }} />
          </button>
        </div>
      </div>

      <div className={`mobile-nav${open ? " open" : ""}`} id="mobile-menu">
        <nav className="mcc" aria-label="Mobile navigation">
          <span className="time">6:53 PM</span>
          {links.map((link) => <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
