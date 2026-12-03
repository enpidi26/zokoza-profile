/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRightIcon, ChatIcon, PlayIcon } from "./Icons";

type FloatProps = { x: number; y: number; w: number; h: number; className?: string; children: ReactNode };

function Float({ x, y, w, h, className = "", children }: FloatProps) {
  return (
    <div className={`abs ${className}`} style={{ left: x, top: y, width: w, height: h } as CSSProperties} aria-hidden="true">
      {children}
    </div>
  );
}

function LoopVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video className="float-icon" src={src} poster={poster} autoPlay muted loop playsInline preload="none" />
  );
}

function MiniWindow({ title, src, poster, w, h }: { title: string; src: string; poster: string; w: number; h: number }) {
  return (
    <div className="mini-win">
      <div className="bar">
        <span className="dots">
          <img src="/assets/win-close.png" alt="" />
          <img src="/assets/win-min.png" alt="" />
          <img src="/assets/win-zoom.png" alt="" />
        </span>
        <img src="/assets/win-x.svg" alt="" />
      </div>
      <div className="screen" style={{ width: w, height: h }}>
        <LoopVideo src={src} poster={poster} />
      </div>
      <span className="mini-caption">{title}</span>
    </div>
  );
}

function NameTag({ blue = false }: { blue?: boolean }) {
  return (
    <div className={`nametag${blue ? " blue" : ""}`}>
      <div className="hdr"><span className="big">hello</span><span className="sm">my name is</span></div>
      <div className="body">zokoza</div>
      <div className="ftr" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Float x={467} y={87} w={72} h={72}><LoopVideo src="/assets/h-bw.mp4" /></Float>
      <Float x={1205} y={535} w={73} h={45} className="m-decor m-pika"><img className="float-icon" src="/assets/gif-pokemon.webp" alt="" /></Float>
      <Float x={20} y={73} w={114} h={69}><LoopVideo src="/assets/gif-spongebob2.mp4" /></Float>
      <Float x={41} y={274} w={51} h={51}><img className="float-icon" src="/assets/sysicon0.avif" alt="" /></Float>
      <Float x={310} y={220} w={40} h={40} className="m-decor m-folder"><img className="float-icon" src="/assets/sysicon1.avif" alt="" /></Float>
      <Float x={1153} y={472} w={44} h={44} className="m-decor m-folder3"><img className="float-icon" src="/assets/sysicon1.avif" alt="" /></Float>
      <Float x={802} y={191} w={22} h={22} className="m-decor m-ball"><img className="float-icon" src="/assets/beachball.svg" alt="" /></Float>
      <Float x={182} y={586} w={104} h={119} className="m-decor m-phone"><img className="float-icon" src="/assets/gif-vintagephone.webp" alt="" /></Float>
      <Float x={0} y={0} w={46} h={46} className="m-decor m-flower"><img className="float-icon" src="/assets/m-flower.avif" alt="" /></Float>
      <Float x={1323} y={41} w={103} h={39}><LoopVideo src="/assets/gif-happy2000.mp4" /></Float>
      <Float x={861} y={113} w={46} h={46}><LoopVideo src="/assets/gif-summerlove.mp4" /></Float>
      <Float x={381} y={118} w={55} h={31} className="kao m-decor m-kao">^ ω ^</Float>
      <Float x={1182} y={388} w={65} h={31} className="kao">{`{ ^-^ }`}</Float>
      <Float x={287} y={458} w={40} h={21} className="kao">(¬_¬)</Float>
      <Float x={867} y={77} w={66} h={25} className="kao">¯\_(ツ)_/¯</Float>
      <Float x={1230} y={135} w={104} h={77} className="m-decor m-nametag-red"><NameTag /></Float>
      <Float x={314} y={22} w={76} h={65} className="m-decor m-tag"><NameTag blue /></Float>
      <Float x={527} y={25} w={182} h={161}>
        <MiniWindow title="zokoza-draw.mov" src="/assets/heyclicky-draw.mp4" poster="/assets/hero-heyclicky-draw-poster.webp" w={172} h={97} />
      </Float>
      <Float x={996} y={62} w={250} h={178}>
        <MiniWindow title="usecase.mov" src="/assets/usecase.mp4" poster="/assets/hero-usecase-poster.webp" w={240} h={114.4} />
      </Float>
      <Float x={125} y={75} w={123} h={265}>
        <MiniWindow title="it-draws-too-omg.mov" src="/assets/it-draws-too-omg.mp4" poster="/assets/hero-it-draws-too-omg-poster.webp" w={113} h={201} />
      </Float>
      <Float x={1262} y={378} w={147} h={308}>
        <MiniWindow title="daddyshome.mov" src="/assets/daddyshome.mp4" poster="/assets/hero-daddyshome-poster.webp" w={137} h={244} />
      </Float>
      <Float x={38} y={405} w={222} h={183}>
        <MiniWindow title="nohandstricklol.mov" src="/assets/nohandstricklol.mp4" poster="/assets/hero-nohandstricklol-poster.webp" w={212} h={119} />
      </Float>

      <div className="abs win-wrap no-fade playing" id="big-video" style={{ left: 320, top: 526, width: 800, height: 470 }}>
        <div className="hellomov">
          <video className="cover" src="/assets/hello-v3-preview.mp4" poster="/assets/hero-hello-v3-poster.webp" autoPlay muted loop playsInline />
          <button type="button" className="play-cta" aria-label="Putar video perkenalan">
            <PlayIcon className="tri" aria-hidden="true" />
            <span>play video</span>
          </button>
        </div>
        <span className="video-caption">studio-reel.mov</span>
      </div>

      <div className="abs headline-wrap no-fade" id="hero-center" style={{ left: 460, top: 235.6 }}>
        <div className="head-group">
          <h1 className="headline">zokoza</h1>
          <p className="subtitle">a small studio turning rough ideas into shipped software</p>
        </div>
        <div>
          <div className="btns">
            <div className="btn-col">
              <a className="btn mac" href="#work">
                <ArrowUpRightIcon className="ico" aria-hidden="true" />
                <span>see our work</span>
                <span className="gloss" aria-hidden="true" />
              </a>
              <span className="btn-sub">selected projects, 2024—2026</span>
            </div>
            <div className="btn-col">
              <a className="btn os-win" href="mailto:hello@zokoza.com?subject=Start%20a%20project">
                <ChatIcon className="ico" aria-hidden="true" />
                <span>start a project</span>
                <span className="gloss" aria-hidden="true" />
              </a>
              <span className="btn-sub">tell us what you need</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
