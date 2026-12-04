"use client";

// The Projects page (/portfolios): a staggered grid of featured projects that
// zooms into a horizontal story for each one, plus a drifting strip of the
// other projects. Content comes from ./data.ts; the motion from ./engine.ts.
//
// The grid renders as normal page content. The cinematic layer (zoom frame,
// pixel dissolve, title card, project story) is portalled to <body>, because
// the site's PageTransition wrapper is transformed and would trap
// position:fixed elements inside it.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FEATURED, HIDDEN, PROJECTS, type ShowcaseProject } from "./data";
import { mountShowcase } from "./engine";
import "./showcase.css";

const featured: ShowcaseProject[] = FEATURED.map((id) => PROJECTS.find((p) => p.id === id)).filter(
  (p): p is ShowcaseProject => Boolean(p),
);
const others = PROJECTS.filter((p) => !FEATURED.includes(p.id) && !HIDDEN.includes(p.id));

const Arrow = () => (
  <svg className="arr" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

// Letter-roll name: each letter is two stacked copies; on hover the white copy
// slides up and the crimson one slides in, one letter after another.
const RollName = ({ text }: { text: string }) => (
  <span className="name">
    <Arrow />
    <span className="roll">
      {[...text].map((c, i) => (
        <span className="ch" key={i} style={{ "--d": `${i * 18}ms` } as React.CSSProperties}>
          <span>{c}</span>
          <span>{c}</span>
        </span>
      ))}
    </span>
  </span>
);

const MoreCard = ({ p }: { p: ShowcaseProject }) => (
  <div className="mc">
    <div className="mimg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.img} alt="" loading="lazy" decoding="async" />
    </div>
    <h3>{p.t}</h3>
    <p>{p.pitch ?? ""}</p>
  </div>
);

const LAYER = `
<div id="black"></div>
<div id="fx"><img alt=""><div class="edge"></div><div class="warp"></div><div class="tint"></div></div>
<canvas id="dis" aria-hidden="true"></canvas>
<div id="card" aria-live="polite"><span class="big" id="cardname"></span></div>
<section id="detail" aria-label="Project details" aria-hidden="true">
  <div class="bgx" aria-hidden="true"><div id="stars"></div><div class="gridx"></div><div class="pl pl2"></div><div class="pl pl1"></div><div class="pl pl4"></div><div class="pl pl3"></div></div>
  <div id="dmark" class="mark" aria-hidden="true"><canvas></canvas></div>
  <header class="dhead">
    <button class="back" id="back" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M14 8H2M7 3 2 8l5 5"/></svg>ALL PROJECTS</button>
  </header>
  <div class="track" id="track" tabindex="0" aria-label="Project story, scroll sideways"></div>
  <footer class="dfoot"><div class="bar"><i id="bar"></i></div></footer>
</section>`;

export default function PortfolioShowcase() {
  const pageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted || !pageRef.current || !layerRef.current) return;
    return mountShowcase(pageRef.current, layerRef.current, featured);
  }, [mounted]);

  return (
    <>
      <div ref={pageRef} className="pshow pshow-page">
        <div id="mark" className="mark" aria-hidden="true">
          <canvas />
        </div>
        <div id="page">
          <main className="wrap">
            <section className="intro">
              <div style={{ gridColumn: "span 7" }}>
                <h1>PROJECTS</h1>
              </div>
              <p>XR, digital twin and simulation projects built by MNET student teams.</p>
            </section>
            <section className="grid" id="grid" aria-label="Projects">
              {featured.map((p, i) => (
                <article className="tile" data-i={i} key={p.id} tabIndex={0} role="link" aria-label={`Open ${p.t}`}>
                  <div className="media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.t} loading="lazy" decoding="async" />
                  </div>
                  <div className="foot">
                    <RollName text={p.t} />
                    <p className="desc">{p.pitch ?? <span className="soon">Details coming soon</span>}</p>
                  </div>
                </article>
              ))}
            </section>
            {others.length > 0 && (
              <section className="more" aria-labelledby="moreh">
                <h2 id="moreh">More projects</h2>
                <div className="marq">
                  <div className="mrow">
                    {others.map((p) => (
                      <MoreCard p={p} key={p.id} />
                    ))}
                  </div>
                  <div className="mrow" aria-hidden="true">
                    {others.map((p) => (
                      <MoreCard p={p} key={p.id} />
                    ))}
                  </div>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
      {mounted &&
        createPortal(
          <div ref={layerRef} className="pshow pshow-layer" dangerouslySetInnerHTML={{ __html: LAYER }} />,
          document.body,
        )}
    </>
  );
}
