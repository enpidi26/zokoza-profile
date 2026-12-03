"use client";

import { useEffect } from "react";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export default function StageMotion() {
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;

      //.section reveal + dim removal
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.88 && rect.bottom > 0) {
          el.classList.add("rvg-in");
          el.classList.remove("sec-dim");
        }
      });

      const footer = document.querySelector<HTMLElement>(".footer");
      if (footer && footer.getBoundingClientRect().top < vh * 0.9) {
        footer.classList.add("revealed");
        footer.classList.remove("sec-dim");
      }

      //marquee scrubbed by scroll position
      const feedback = document.querySelector<HTMLElement>(".fb");
      const track = document.querySelector<HTMLElement>(".fb-marquee-track");
      if (feedback && track) {
        const rect = feedback.getBoundingClientRect();
        const progress = clamp((vh * 0.8 - rect.top) / (rect.height + vh * 0.6));
        track.style.transform = `translateX(${130 - 260 * progress}px)`;
      }

      // work rows: asking -> answering -> dimmed, following scroll
      document.querySelectorAll<HTMLElement>(".work-row").forEach((row) => {
        const rect = row.getBoundingClientRect();
        const center = vh * 0.5;
        const reply = row.querySelector<HTMLElement>(".work-reply");
        const pill = row.querySelector<HTMLElement>(".work-pill");

        if (rect.top > center || rect.bottom < 0) {
          row.classList.add("dimmed");
          row.classList.remove("asking", "answering");
          reply?.classList.remove("show");
          pill?.classList.remove("typing");
          return;
        }

        row.classList.add("rvg-in");
        row.classList.remove("dimmed");
        const progress = clamp((center - rect.top) / rect.height);
        if (progress < 0.32) {
          row.classList.add("asking");
          row.classList.remove("answering");
          reply?.classList.remove("show");
          pill?.classList.add("typing");
        } else {
          row.classList.add("answering");
          row.classList.remove("asking");
          reply?.classList.add("show");
          pill?.classList.remove("typing");
        }
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
