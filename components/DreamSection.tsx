/* eslint-disable @next/next/no-img-element */

export default function DreamSection() {
  return (
    <>
      <section className="man-section sec-dim reveal" id="dream" style={{ top: 2733 }} aria-label="Zokoza vision">
        <span className="eyebrow man-plabel reveal rv-late">the dream</span>

        <div className="man-arches reveal" style={{ left: 0, top: 120, width: 1440, height: 511 }} aria-hidden="true">
          <img className="man-arches-poster" src="/assets/man-arches-poster.webp" alt="" />
          <video className="man-arches-vid" src="/assets/arches.mp4" poster="/assets/man-arches-poster.webp" muted loop playsInline preload="none" />
          <div className="man-rainbow" style={{ left: 0, top: 17, width: 1440, height: 494 }} />
        </div>

        <img className="man-decor no-drag reveal" src="/assets/man-mail.webp" style={{ left: 989, top: 227, width: 70, height: 53 }} alt="you've got mail" />
        <img className="man-decor no-drag reveal" src="/assets/man-cat.avif" style={{ left: 337, top: 138, width: 96.5, height: 95.79 }} alt="" />
        <img className="man-decor no-drag reveal" src="/assets/man-astro.avif" style={{ left: 234, top: 493, width: 63.29, height: 55.51 }} alt="" />
        <img className="man-decor no-drag reveal" src="/assets/man-laptop.avif" style={{ left: 1087, top: 538, width: 137.55, height: 131.89 }} alt="" />

        <div className="man-window no-drag manifesto reveal rv-late" style={{ left: 480, top: 112.5 }}>
          <div className="titlebar">
            <span className="dots">
              <img src="/assets/win-close.png" alt="" />
              <img src="/assets/win-min.png" alt="" />
              <img src="/assets/win-zoom.png" alt="" />
            </span>
            <span className="t"><span className="t-ico" aria-hidden="true" />notes</span>
          </div>
          <div className="doc">
            <p className="txt">we&apos;re a software studio and AI agency for teams who want to build, not babysit tools.</p>
            <p className="txt">we make web apps, AI agents, and RAG systems that turn scattered knowledge into something useful.</p>
            <p className="txt">
              we believe the next leap in AI is less about bigger models and more about{" "}
              <span className="ink">interfaces that make powerful technology feel obvious.</span>
            </p>
            <p className="txt">we take ideas from first sketch to shipped product — design, engineering, and everything in between.</p>
            <p className="txt">we&apos;re early and building in public. try what we have today and lmk what you think.<span className="caret" aria-hidden="true" /></p>
          </div>
          <div className="sign">
            <a className="who" href="#footer">
              <img src="/assets/man-farza-src.webp" alt="Navid" />
              <span className="name"><span className="a">navid,</span><span className="b">founder</span></span>
            </a>
            <span className="heyclicky-box">
              <span className="heyclicky">zokoza</span>
            </span>
          </div>
        </div>
      </section>
      <div className="side-fade" style={{ top: 2733, height: 768 }} aria-hidden="true" />
    </>
  );
}
