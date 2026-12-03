/* eslint-disable @next/next/no-img-element */

type Work = {
  name: string;
  title: string;
  description: string;
  outcome: string;
  windowTitle: string;
  link: string;
  tone: "blue" | "teal";
  alignRight: boolean;
  video?: string;
  poster?: string;
  screenshots?: string[];
};

function WorkWindow({ title, src, poster, screenshots }: { title: string; src?: string; poster?: string; screenshots?: string[] }) {
  return (
    <div className="work-win">
      <div className="work-desktop">
        <div className="work-fig">
          <div className="bar">
            <span className="dots" aria-hidden="true">
              <img src="/assets/win-close.png" alt="" />
              <img src="/assets/win-min.png" alt="" />
              <img src="/assets/win-zoom.png" alt="" />
            </span>
            <span className="t">{title}</span>
          </div>
          <div className="canvas">
            {screenshots ? (
              <div className="work-shots">
                {screenshots.map((shot) => <img className="work-shot" key={shot} src={shot} alt="" />)}
              </div>
            ) : (
              <video className="scene" src={src} poster={poster} autoPlay muted loop playsInline preload="none" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const works: Work[] = [
  {
    name: "nongtong",
    title: "nongtong",
    description:
      "stream anime and donghua, read manga for free without an account — your library and history stay in the browser, with no ads or pop-ups.",
    outcome: "free, no account, no ads",
    windowTitle: "nongtong — anime & manga",
    screenshots: [
      "/assets/work-nongtong-1.jpg",
      "/assets/work-nongtong-2.jpg",
      "/assets/work-nongtong-3.jpg",
    ],
    link: "mailto:hello@zokoza.com?subject=nongtong",
    tone: "blue",
    alignRight: false,
  },
  {
    name: "vibe log",
    title: "VibeLog",
    description:
      "a prompt journal that records what you asked, rates the result, and turns what worked into ready-to-paste prompt packs.",
    outcome: "ready-to-paste prompt packs",
    windowTitle: "VibeLog — prompt journal",
    screenshots: [
      "/assets/work-vibelog-landing.png",
      "/assets/work-vibelog-features.png",
      "/assets/work-vibelog-dashboard.png",
    ],
    link: "https://vibelogindonesia.vercel.app/",
    tone: "teal",
    alignRight: true,
  },
  {
    name: "rf harness",
    title: "RF Harness",
    description:
      "a browser port seam that replaces electron with websocket ipc, running multi-agent office simulations inside a web tab.",
    outcome: "delegated agents, right in the browser",
    windowTitle: "RF Harness — agents",
    video: "/assets/work-munder-difflin.mp4",
    poster: "/assets/work-munder-difflin-poster.jpg",
    link: "https://github.com/enpidi26/rf-harness",
    tone: "blue",
    alignRight: false,
  },
];

export default function WorkSection() {
  return (
    <section className="work" id="work" style={{ top: 980 }} aria-label="Our works">
      <div className="work-rows">
        {works.map((work) => (
          <article key={work.name} className={`work-row${work.alignRight ? " align-right" : ""}`}>
            <div className="work-trans">
              <div className="work-wave" aria-hidden="true">
                <div className="wbars">
                  {[8, 12, 16, 22, 28, 24, 20, 28, 22, 16, 12, 8].map((height, i) => (
                    <i key={i} style={{ height }} />
                  ))}
                </div>
              </div>
              <div className="work-mid">
                <div className="work-convo">
                  <div className={`work-pill ${work.tone}`}><span>{work.name}</span></div>
                  <div className="work-reply"><span className={`rep work-bubble ${work.tone}`}>{work.outcome}</span></div>
                </div>
              </div>
              <div className="work-copy">
                <h3 className="work-h">{work.title}</h3>
                <p className="work-d">{work.description}</p>
                <a
                  className="work-link"
                  href={work.link}
                  target={work.link.startsWith("http") ? "_blank" : undefined}
                  rel={work.link.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {work.link.startsWith("http") ? "view project ↗" : "ask about this project ↗"}
                </a>
              </div>
            </div>
            <WorkWindow title={work.windowTitle} src={work.video} poster={work.poster} screenshots={work.screenshots} />
          </article>
        ))}
      </div>
    </section>
  );
}
