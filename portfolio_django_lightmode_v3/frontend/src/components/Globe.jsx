import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks';

/** Rotating dotted "network" globe drawn on a canvas (lime on black, rim-lit from the right). */
export default function Globe() {
  const wrap = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let t0 = performance.now();
    let C = {};
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const v = (n) => cs.getPropertyValue(n).trim();
      C = { line: v('--globe-line'), dot: v('--globe-dot'), rim: v('--globe-rim'), b0: v('--globe-b0'), b1: v('--globe-b1'), b2: v('--globe-b2'), pulse: v('--globe-pulse') };
    };
    readColors();

    // --- geometry ---
    const land = [];
    const N = 1700;
    const GA = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = GA * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      const lat = Math.asin(y);
      const lon = Math.atan2(z, x);
      const v =
        Math.sin(lon * 2.1 + 1.3) * Math.cos(lat * 2.4) +
        Math.sin(lon * 4.7 - lat * 3.1) * 0.5 +
        Math.cos(lon * 1.2 + lat * 5.3) * 0.35;
      if (v > 0.2) land.push([x, y, z, 0.45 + ((i * 7919) % 100) / 180]);
    }
    const arcs = [];
    for (let k = 0; k < 8; k += 1) {
      const a = land[(k * 131 + 17) % land.length];
      const b = land[(k * 257 + 400) % land.length];
      arcs.push({ a, b, ph: k * 0.137 });
    }
    const TILT = 0.38;
    const rot = (p, ang, lift = 1) => {
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const X = (p[0] * c + p[2] * s) * lift;
      const Z0 = (-p[0] * s + p[2] * c) * lift;
      const Y0 = p[1] * lift;
      const ct = Math.cos(TILT);
      const st = Math.sin(TILT);
      return [X, Y0 * ct - Z0 * st, Y0 * st + Z0 * ct];
    };
    const sph = (lat, lon) => [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];

    function resize() {
      const r = wrap.current.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width * dpr));
      h = Math.max(1, Math.round(r.height * dpr));
      cv.width = w;
      cv.height = h;
      if (reduce) draw(performance.now());
    }

    function draw(now) {
      const ang = reduce ? 0.9 : ((now - t0) / 1000) * 0.16 + 0.9;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.46;

      // body
      const body = ctx.createRadialGradient(cx + R * 0.35, cy - R * 0.1, R * 0.05, cx, cy, R);
      body.addColorStop(0, C.b0);
      body.addColorStop(0.65, C.b1);
      body.addColorStop(1, C.b2);
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // graticule
      ctx.lineWidth = Math.max(1, dpr * 0.6);
      ctx.strokeStyle = `rgba(${C.line},0.16)`;
      const strokeLine = (pts) => {
        let pen = false;
        ctx.beginPath();
        for (const q of pts) {
          if (q[2] > 0) {
            const x = cx + q[0] * R;
            const y = cy - q[1] * R;
            if (!pen) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();
      };
      for (let lon = 0; lon < 360; lon += 30) {
        const pts = [];
        for (let lat = -85; lat <= 85; lat += 5) pts.push(rot(sph((lat * Math.PI) / 180, (lon * Math.PI) / 180), ang));
        strokeLine(pts);
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts = [];
        for (let lon = 0; lon <= 360; lon += 6) pts.push(rot(sph((lat * Math.PI) / 180, (lon * Math.PI) / 180), ang));
        strokeLine(pts);
      }

      // land dots
      for (const p of land) {
        const q = rot(p, ang);
        if (q[2] <= 0) continue;
        const a = (0.18 + 0.82 * q[2]) * p[3];
        ctx.fillStyle = `rgba(${C.dot},${a.toFixed(3)})`;
        const s = (0.7 + 1.3 * q[2]) * dpr;
        ctx.fillRect(cx + q[0] * R - s / 2, cy - q[1] * R - s / 2, s, s);
      }

      // connection arcs with travelling pulse
      ctx.lineWidth = Math.max(1, dpr * 0.9);
      for (const arc of arcs) {
        const pts = [];
        const [a, b] = [arc.a, arc.b];
        const dot = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
        for (let u = 0; u <= 1.001; u += 0.04) {
          const s1 = Math.sin((1 - u) * dot) / Math.sin(dot || 1);
          const s2 = Math.sin(u * dot) / Math.sin(dot || 1);
          const v = [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
          pts.push(rot(v, ang, 1 + 0.22 * Math.sin(Math.PI * u)));
        }
        ctx.strokeStyle = `rgba(${C.line},0.4)`;
        let pen = false;
        ctx.beginPath();
        for (const q of pts) {
          if (q[2] > 0.02) {
            const x = cx + q[0] * R;
            const y = cy - q[1] * R;
            if (!pen) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();
        if (!reduce) {
          const u = (((now - t0) * 0.00018 + arc.ph) % 1 + 1) % 1;
          const i = Math.min(pts.length - 1, Math.floor(u * (pts.length - 1)));
          const q = pts[i];
          if (q[2] > 0.02) {
            ctx.fillStyle = C.pulse;
            ctx.shadowColor = `rgba(${C.line},0.9)`;
            ctx.shadowBlur = 10 * dpr;
            ctx.beginPath();
            ctx.arc(cx + q[0] * R, cy - q[1] * R, 2 * dpr, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // rim light (strongest on the right, like the reference)
      const rim = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
      rim.addColorStop(0, `rgba(${C.line},0.05)`);
      rim.addColorStop(0.6, `rgba(${C.line},0.2)`);
      rim.addColorStop(1, `rgba(${C.rim},0.95)`);
      ctx.strokeStyle = rim;
      ctx.lineWidth = 2 * dpr;
      ctx.shadowColor = `rgba(${C.line},0.8)`;
      ctx.shadowBlur = 26 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    function loop(now) {
      if (visible && !document.hidden) draw(now);
      raf = requestAnimationFrame(loop);
    }

    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap.current);
    let io;
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
      });
      io.observe(wrap.current);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div className="globe" ref={wrap} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
