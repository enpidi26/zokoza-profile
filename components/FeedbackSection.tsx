/* eslint-disable @next/next/no-img-element */

const tweets = [
  { name: "maya tan", handle: "@mayabuilds", text: "okay the handover was actually clean. repo, docs, no weird lock-in. wild.", date: "5/30/26, 10:22 PM", stats: ["144", "2.7k"], tone: "52,199,89", av: "fb-av-gdb.avif" },
  { name: "rijal", handle: "@rijalcodes", text: "we gave them a messy spreadsheet and half an idea. they shipped the whole thing.", date: "4/27/26, 3:21 AM", stats: ["4", "154"], tone: "0,195,208", av: "fb-av-shpigford.avif" },
  { name: "sasha lee", handle: "@sashaships", text: "first studio that didn't make me sit through a 40-slide deck before writing code.", date: "5/30/26, 6:12 PM", stats: ["14"], tone: "255,102,102", av: "fb-av-6.avif" },
  { name: "dwi", handle: "@dwidev", text: "the rag setup just answers questions from our docs now. feels like cheating haha", date: "4/6/26, 6:12 PM", stats: ["151"], tone: "0,136,255", av: "fb-av-wang.avif" },
  { name: "noah park", handle: "@noahbuilds", text: "they built the web app and the agent layer. rare combo, honestly.", date: "4/8/26, 1:51 PM", stats: ["19", "526"], tone: "255,180,70", av: "fb-av-lenny.avif" },
  { name: "aisha", handle: "@aishaproduct", text: "i will tell my kids zokoza turned three spreadsheets into one button", date: "4/5/26, 8:19 PM", stats: ["12", "86"], tone: "120,190,160", av: "fb-av-7.avif" },
  { name: "tom wright", handle: "@tomwright", text: "weekly demos, real progress, no status theatre. love it.", date: "6/16/26, 2:12 PM", stats: ["4", "102"], tone: "255,120,120", av: "fb-av-aaron.avif" },
  { name: "nadia r", handle: "@nadiar", text: "thought we needed a bigger team. turns out we needed zokoza for six weeks.", date: "4/8/26, 5:46 PM", stats: ["38"], tone: "255,140,180", av: "fb-av-putri.avif" },
  { name: "farhan", handle: "@farhanz", text: "can we just keep them on retainer forever", date: "4/25/26, 11:05 PM", stats: ["3", "41"], tone: "100,190,140", av: "fb-av-sharif.avif" },
];

function TweetCard({ tweet }: { tweet: (typeof tweets)[number] }) {
  return (
    <article className="fb-card reveal">
      <div
        className="fb-bar"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(${tweet.tone},.2), rgba(${tweet.tone},.2)), linear-gradient(90deg,#d6d5d7 0%,#f0f0f0 50%,#d6d5d7 100%)`,
        }}
      >
        <span className="fb-dots">
          <img src="/assets/win-close.png" alt="" />
          <img src="/assets/win-min.png" alt="" />
          <img src="/assets/win-zoom.png" alt="" />
        </span>
        <img className="fb-x" src="/assets/win-x.svg" alt="" />
      </div>
      <div className="fb-body">
        <div className="fb-head">
          <img className="fb-av" src={`/assets/${tweet.av}`} alt="" />
          <div className="fb-who">
            <span className="fb-name">{tweet.name}</span>
            <span className="fb-handle">{tweet.handle}</span>
          </div>
          <span className="fb-follow"><img src="/assets/fb-follow.svg" alt="follow" /></span>
        </div>
        <p className="fb-text">{tweet.text}</p>
        <p className="fb-time">{tweet.date}</p>
        <div className="fb-stats">
          {tweet.stats.map((stat, i) => (
            <span key={i}>
              <img src={i === 0 && tweet.stats.length > 1 ? "/assets/fb-repost.svg" : "/assets/fb-like.svg"} alt="" />
              {stat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function FeedbackSection() {
  const words = ["they ship with us everyday", "they ship with us everyday", "they ship with us everyday", "they ship with us everyday", "they ship with us everyday"];
  const columns = [0, 1, 2].map((column) => tweets.filter((_, i) => i % 3 === column));

  return (
    <section className="fb sec-dim reveal" id="trust" style={{ top: 3511 }} aria-label="Client feedback">
      <span className="eyebrow fb-plabel reveal rv-late">feedback</span>

      <div className="fb-sticker reveal">
        <img src="/assets/noregrets.avif" alt="No Regrets!" />
      </div>

      <div className="fb-marquee reveal rv-late">
        <div className="fb-marquee-track">
          {words.map((word, i) => <span key={i} className={i === 2 ? "on" : ""}>{word}</span>)}
        </div>
      </div>

      <div className="fb-wall reveal">
        {columns.map((column, i) => <div className="fb-col" key={i}>{column.map((tweet) => <TweetCard key={tweet.handle} tweet={tweet} />)}</div>)}
      </div>

      <div className="fb-banner reveal">
        <div className="fb-banner-thumb">
          <video src="/assets/fb-thumb.mp4" autoPlay muted loop playsInline preload="none" />
        </div>
        <div className="fb-banner-inner">
          <p className="fb-banner-text">
            good work spreads by word of mouth.{" "}
            <a className="fb-banner-link" href="#pr">start a project</a>
          </p>
        </div>
      </div>
    </section>
  );
}
