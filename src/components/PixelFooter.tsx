"use client";

import { useEffect, useRef } from "react";

/**
 * Pixel-art Germany ↔ Japan scene for the footer.
 *
 * The scene is drawn procedurally onto a small canvas (every canvas pixel is
 * 2–3 CSS pixels, `image-rendering: pixelated`). It sits in the dark and is
 * only lit around the pointer, like a torch; the light is quantised and
 * ordered-dithered so it stays pixelated. Without a fine pointer (touch) or
 * with reduced motion the scene is simply drawn evenly lit and static.
 */

type RGB = [number, number, number];

const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];

const BG = hex("#040C24");
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const SKY = ["#06143A", "#0B1F55", "#142B6B", "#233C80", "#3A4F94"].map(hex);
const RED = hex("#E6321C");
const RED_DEEP = hex("#B8240F");
const STONE = hex("#B7C0D8");
const STONE_MID = hex("#8D99B8");
const STONE_DARK = hex("#5C6A92");
const INNER = hex("#050E2C");
const FUJI_L = hex("#2B3F6E");
const FUJI_R = hex("#1A2956");
const SNOW_L = hex("#DDE4F2");
const SNOW_R = hex("#AEB9D6");
const HILL = hex("#0C1A48");
const GROUND = hex("#081539");
const GROUND_HI = hex("#10215A");
const RIDGE = hex("#040B24");

const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Scene = {
  w: number;
  h: number;
  px: Uint8Array; // albedo rgb
  glow: Uint8Array; // 1 = always a bit lit (sun, torii)
  sky: Uint8Array; // 1 = open sky (clouds and twinkling stars may draw here)
  stars: { x: number; y: number; p: number }[];
  hy: number;
  sun: { x: number; y: number };
};

function buildScene(w: number, h: number): Scene {
  const px = new Uint8Array(w * h * 3);
  const glow = new Uint8Array(w * h);
  const sky = new Uint8Array(w * h);

  const put = (x: number, y: number, c: RGB, g = 0, sk = 0) => {
    x = Math.floor(x);
    y = Math.floor(y);
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const i = y * w + x;
    px[i * 3] = c[0];
    px[i * 3 + 1] = c[1];
    px[i * 3 + 2] = c[2];
    glow[i] = g;
    sky[i] = sk;
  };
  const rect = (x: number, y: number, rw: number, rh: number, c: RGB, g = 0) => {
    for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) put(x + i, y + j, c, g);
  };

  const hy = Math.floor(h * 0.7); // horizon / ground line

  // Sky: dithered vertical gradient
  for (let y = 0; y < hy; y++) {
    const t = Math.pow(y / hy, 1.4) * (SKY.length - 1);
    const base = Math.min(SKY.length - 2, Math.floor(t));
    const frac = t - base;
    for (let x = 0; x < w; x++) {
      const th = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      put(x, y, frac > th ? SKY[base + 1] : SKY[base], 0, 1);
    }
  }
  // Stars
  const starList: { x: number; y: number; p: number }[] = [];
  const rnd = rng(7);
  const stars = Math.floor((w * hy) / 520);
  for (let i = 0; i < stars; i++) {
    const sxp = Math.floor(rnd() * w);
    const syp = Math.floor(rnd() * hy * 0.7);
    starList.push({ x: sxp, y: syp, p: rnd() * 6.28 });
    put(sxp, syp, hex("#CFD8F0"), 0, 1);
  }

  // Sun
  const sr = Math.max(10, Math.floor(h * 0.24));
  const sx = Math.min(Math.floor(w * 0.89), w - sr - 4);
  const sy = hy - Math.floor(sr * 0.8);
  for (let y = sy - sr; y <= sy + sr; y++) {
    for (let x = sx - sr; x <= sx + sr; x++) {
      const d = Math.hypot(x - sx, y - sy);
      if (d <= sr) put(x, y, d > sr - 1.5 ? mix(RED, hex("#F26A55"), 0.5) : RED, 1, 1);
    }
  }

  // Fuji
  const fcx = Math.floor(w * 0.75);
  const fHalf = Math.floor(h * 0.78);
  const fPeak = Math.floor(h * 0.4);
  for (let x = fcx - fHalf; x <= fcx + fHalf; x++) {
    const u = 1 - Math.abs(x - fcx) / fHalf;
    if (u <= 0) continue;
    const top = hy - Math.floor(fPeak * Math.pow(u, 1.28));
    const left = x < fcx;
    const jag = ((x * 7) % 5) - 2;
    const snowY = hy - fPeak * 0.7 + jag + (1 - u) * 6;
    for (let y = top; y < hy; y++) {
      const snow = y < snowY;
      put(x, y, snow ? (left ? SNOW_L : SNOW_R) : left ? FUJI_L : FUJI_R);
    }
  }

  // Far hills
  for (let x = 0; x < w; x++) {
    const top = hy - 3 - Math.floor(2 * Math.sin(x / 9) + 2 * Math.sin(x / 23 + 1));
    for (let y = top; y < hy; y++) put(x, y, HILL);
  }

  // Ground with dithered highlight band below the horizon
  for (let y = hy; y < h; y++) {
    const t = (y - hy) / (h - hy);
    for (let x = 0; x < w; x++) {
      const th = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      put(x, y, 0.55 - t * 1.4 > th ? GROUND_HI : GROUND);
    }
  }

  // Brandenburg Gate (designed on a 44-unit grid, scaled by s)
  const gw = Math.min(h * 1.05, w * 0.36);
  const s = Math.max(1, Math.floor(gw / 44));
  const gx = Math.floor(Math.max(gw / 2 + 6, w * 0.24));
  const g0 = hy; // ground line
  const R = (ux: number, uy: number, uw: number, uh: number, c: RGB) =>
    rect(gx + ux * s, g0 - (uy + uh) * s, uw * s, uh * s, c);
  // pavilions
  for (const side of [-1, 1]) {
    const px0 = side < 0 ? -34 : 24;
    R(px0, 0, 10, 11, INNER);
    for (const cx of [0, 4, 8]) R(px0 + cx, 0, 2, 11, STONE_MID);
    R(px0 - 1, 11, 12, 1, STONE);
    for (let r = 0; r < 5; r++) R(px0 - 1 + r, 12 + r, 12 - r * 2, 1, r % 2 ? STONE_MID : STONE);
  }
  // main gate
  R(-21, 0, 42, 2, STONE_DARK);
  R(-19, 2, 38, 14, INNER);
  for (const cx of [-19, -13, -6, 3, 10, 16]) {
    R(cx, 2, 3, 14, STONE_MID);
    R(cx, 2, 1, 14, STONE); // lit edge
  }
  R(-21, 16, 42, 3, STONE);
  for (let i = -20; i < 21; i += 2) R(i, 18, 1, 1, STONE_DARK); // triglyphs
  R(-17, 19, 34, 5, STONE_MID);
  for (let i = 0; i < 5; i++) R(-15 + i * 7, 20, 4, 2, STONE_DARK);
  R(-18, 24, 36, 1, STONE);

  // Torii (front right)
  const ridgeTop = (x: number) =>
    h - Math.floor((h - hy) * 0.28) + Math.floor(2 * Math.sin(x / 17) + 1.5 * Math.sin(x / 41 + 2));
  // Torii (units are canvas pixels; `t` scales it on tall canvases)
  const t = Math.max(1, Math.floor(h / 100));
  const tx = Math.max(
    Math.floor(fcx - fHalf * 0.8),
    gx + 36 * s + 18 * t,
  );
  const tb = hy + Math.floor((h - hy) * 0.3); // ground line of the posts
  const TR = (ux: number, uy: number, uw: number, uh: number, c: RGB) =>
    rect(tx + ux * t, tb - (uy + uh) * t, uw * t, uh * t, c, 1);
  const POST_H = 24;
  const TORII_DARK = hex("#5E1209");
  const TORII_LIGHT = hex("#F26A55");
  const KASA_TOP = hex("#1B0A12");
  for (const side of [-1, 1]) {
    const cx = side * 10 - 1; // left edge of a 3px post
    TR(cx, 0, 3, POST_H, RED);
    TR(cx, 0, 1, POST_H, TORII_LIGHT); // lit edge
    TR(cx + 2, 0, 1, POST_H, RED_DEEP); // shaded edge
    TR(cx - 1, 0, 5, 2, TORII_DARK); // stone base
  }
  // nuki (lower tie beam) pokes out past both posts
  TR(-14, POST_H - 8, 28, 2, RED);
  TR(-14, POST_H - 8, 28, 1, RED_DEEP);
  // gakuzuka (centre strut with plaque)
  TR(-1, POST_H - 6, 2, 6, RED_DEEP);
  // shimagi (thin beam directly under the roof beam)
  TR(-15, POST_H, 30, 1, RED_DEEP);
  // kasagi (top beam): swept-up ends, dark cap on top
  for (let ux = -18; ux <= 17; ux++) {
    const lift = Math.round(3.2 * Math.pow(Math.abs(ux + 0.5) / 18, 3));
    const y0 = POST_H + 1 + lift;
    TR(ux, y0, 1, 1, RED_DEEP); // underside
    TR(ux, y0 + 1, 1, 1, RED);
    TR(ux, y0 + 2, 1, 1, KASA_TOP); // black cap
  }

  // Foreground ridge silhouette
  for (let x = 0; x < w; x++) {
    for (let y = ridgeTop(x); y < h; y++) {
      // keep torii posts planted on the ridge
      const i = y * w + x;
      if (glow[i] === 1 && px[i * 3] === RED[0]) continue;
      put(x, y, RIDGE);
    }
  }

  return { w, h, px, glow, sky, stars: starList, hy, sun: { x: sx, y: sy } };
}

const CLOUD = hex("#A9B8E6");

type Cloud = { y: number; cw: number; ch: number; speed: number; x0: number };

function makeClouds(w: number, hy: number): Cloud[] {
  const r = rng(11);
  const n = Math.max(3, Math.round(w / 110));
  return Array.from({ length: n }, (_, k) => ({
    y: Math.floor(hy * (0.1 + 0.5 * ((k + r() * 0.6) / n))),
    cw: 26 + Math.floor(r() * 30),
    ch: 5 + Math.floor(r() * 4),
    speed: 4 + r() * 5, // canvas px per second
    x0: r() * (w + 80),
  }));
}

export function PixelFooter({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;
    const footer = wrap.closest("footer") ?? wrap;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const torch = fine && !reduce; // pointer-lit scene
    const animate = !reduce; // drifting clouds, twinkling stars

    let scene: Scene | null = null;
    let scale = 3;
    let img: ImageData | null = null;
    let clouds: Cloud[] = [];
    let dynFlag: Uint8Array = new Uint8Array(0);
    let dynRgb: Uint8Array = new Uint8Array(0);
    let visible = true;
    let raf = 0;
    let t0 = performance.now();
    // torch: current + target position (canvas pixels)
    const cur = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    /** Per-frame overlay: clouds + twinkling stars, only over open sky. */
    const overlay = (time: number) => {
      if (!scene) return;
      const { w, px, sky, glow, stars, hy } = scene;
      dynFlag.fill(0);
      for (const st of stars) {
        if (Math.sin(time * 1.6 + st.p) > 0.55) continue; // blink off
        const i = st.y * w + st.x;
        if (!sky[i] || glow[i]) continue; // not over the sun
        dynFlag[i] = 1;
        dynRgb[i * 3] = 255;
        dynRgb[i * 3 + 1] = 255;
        dynRgb[i * 3 + 2] = 255;
      }
      for (const c of clouds) {
        const span = w + c.cw + 40;
        const cx = ((c.x0 + time * c.speed) % span) - c.cw / 2 - 10;
        for (let dy = -c.ch; dy <= c.ch; dy++) {
          const y = c.y + dy;
          if (y < 0 || y >= hy) continue;
          for (let dx = -c.cw; dx <= c.cw; dx++) {
            const x = Math.floor(cx + dx);
            if (x < 0 || x >= w) continue;
            // two overlapping ellipses make a flat-bottomed puff
            const e1 = (dx / (c.cw * 0.5)) ** 2 + (dy / (c.ch * 0.55)) ** 2;
            const e2 = ((dx - c.cw * 0.18) / (c.cw * 0.3)) ** 2 + ((dy + c.ch * 0.3) / (c.ch * 0.6)) ** 2;
            const cover = Math.max(1 - e1, 1 - e2);
            if (cover <= 0 || dy > c.ch * 0.35) continue;
            const th = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
            if (cover * 1.4 < th) continue;
            const i = y * w + x;
            if (!sky[i]) continue;
            const m = dy < -c.ch * 0.1 ? 0.55 : 0.38; // lighter top, darker belly
            dynFlag[i] = 1;
            dynRgb[i * 3] = px[i * 3] + (CLOUD[0] - px[i * 3]) * m;
            dynRgb[i * 3 + 1] = px[i * 3 + 1] + (CLOUD[1] - px[i * 3 + 1]) * m;
            dynRgb[i * 3 + 2] = px[i * 3 + 2] + (CLOUD[2] - px[i * 3 + 2]) * m;
          }
        }
      }
    };

    const draw = () => {
      if (!scene || !img) return;
      const { w, h, px, glow } = scene;
      const data = img.data;
      const radius = Math.max(90, h * 1.05);
      const ambient = torch ? 0.14 : 0.9;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          let level = ambient;
          if (torch) {
            const d = Math.hypot(x - cur.x, y - cur.y);
            let f = Math.max(0, 1 - d / radius);
            f = f * f * (3 - 2 * f);
            level = ambient + (1 - ambient) * f;
            if (glow[i]) level = Math.max(level, 0.5);
          }
          const v = level * 6;
          const base = Math.floor(v);
          const th = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
          const q = Math.min(1, (base + (v - base > th ? 1 : 0)) / 6);
          const src = dynFlag[i] ? dynRgb : px;
          const o = i * 4;
          data[o] = BG[0] + (src[i * 3] - BG[0]) * q;
          data[o + 1] = BG[1] + (src[i * 3 + 1] - BG[1]) * q;
          data[o + 2] = BG[2] + (src[i * 3 + 2] - BG[2]) * q;
          data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const frame = (now: number) => {
      raf = 0;
      cur.x += (target.x - cur.x) * 0.14;
      cur.y += (target.y - cur.y) * 0.14;
      if (animate) overlay((now - t0) / 1000);
      draw();
      const moving =
        Math.abs(target.x - cur.x) > 0.3 || Math.abs(target.y - cur.y) > 0.3;
      if (visible && (animate || moving)) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const cw = wrap.clientWidth;
      const ch = wrap.clientHeight;
      if (!cw || !ch) return;
      scale = cw < 640 ? 2 : 3;
      const w = Math.ceil(cw / scale);
      const h = Math.ceil(ch / scale);
      canvas.width = w;
      canvas.height = h;
      scene = buildScene(w, h);
      img = ctx.createImageData(w, h);
      dynFlag = new Uint8Array(w * h);
      dynRgb = new Uint8Array(w * h * 3);
      clouds = makeClouds(w, scene.hy);
      target.x = scene.sun.x;
      target.y = scene.sun.y;
      cur.x = target.x;
      cur.y = target.y;
      t0 = performance.now();
      if (animate) overlay(0);
      draw();
      kick();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      target.x = (e.clientX - r.left) / scale;
      target.y = (e.clientY - r.top) / scale;
      kick();
    };
    const onLeave = () => {
      if (!scene) return;
      target.x = scene.sun.x;
      target.y = scene.sun.y;
      kick();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    // Only run the loop while the scene is on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);
    if (torch) {
      footer.addEventListener("pointermove", onMove);
      footer.addEventListener("pointerleave", onLeave);
    }
    return () => {
      ro.disconnect();
      io.disconnect();
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className={className}>
      <canvas
        ref={canvasRef}
        className="block h-full w-full [image-rendering:pixelated]"
      />
    </div>
  );
}
