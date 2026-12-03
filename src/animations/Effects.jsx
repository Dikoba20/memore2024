import { useEffect, useRef, useState } from "react";

/* =========================================================
   OUTILS
   ========================================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isTouch = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: none)").matches;

const INTRO_KEY = "memoire2046-intro-vue";

/* L'intro ne se joue qu'une fois par session (pas à chaque retour). */
export function shouldPlayIntro() {
  if (prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

/* =========================================================
   1. INTRO CINÉMATIQUE : compteur 2006 → 2046 + rideau
   ========================================================= */

export function IntroLoader({ onDone }) {
  const [year, setYear] = useState(2006);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const duration = 1900;
    const start = performance.now();
    let frame;
    let leaveTimer;
    let doneTimer;

    // easeInOutCubic : démarre doucement, accélère, ralentit sur 2046
    const ease = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setYear(Math.round(2006 + ease(t) * 40));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        leaveTimer = setTimeout(() => setLeaving(true), 350);
        doneTimer = setTimeout(() => {
          try {
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {
            /* stockage indisponible : pas grave */
          }
          document.body.style.overflow = "";
          doneRef.current?.();
        }, 350 + 1000);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const progress = ((year - 2006) / 40) * 100;

  return (
    <div className={`intro ${leaving ? "intro--leave" : ""}`} aria-hidden="true">
      <div className="intro-panel intro-panel--top" />
      <div className="intro-panel intro-panel--bottom" />

      <div className="intro-content">
        <div className="intro-logo">
          MÉMOIRE<span>2046</span>
        </div>

        <div className="intro-year">{year}</div>

        <div className="intro-bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>

        <div className="intro-caption">
          <span>2006</span>
          <span>Un voyage à travers le temps</span>
          <span>2046</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. CHAMP D'ÉTOILES (canvas) + étoiles filantes
   ========================================================= */

export function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let stars = [];
    let shooting = null;
    let nextShot = performance.now() + 2500;
    let frame;
    let running = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round((width * height) / 5200);
      stars = Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 = loin, 1 = proche
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.3 + depth * 1.3,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.8,
          gold: Math.random() < 0.12,
        };
      });
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (const s of stars) {
        const twinkle = reduced
          ? 0.7
          : 0.45 + 0.55 * Math.sin(now * 0.001 * s.speed + s.phase) ** 2;
        const px = s.x + mouse.x * s.depth * 18;
        const py = s.y + mouse.y * s.depth * 18;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(240, 210, 140, ${twinkle})`
          : `rgba(200, 235, 255, ${twinkle * (0.4 + s.depth * 0.6)})`;
        ctx.fill();
      }

      // étoile filante
      if (!reduced) {
        if (!shooting && now > nextShot) {
          shooting = {
            x: width * (0.3 + Math.random() * 0.7),
            y: Math.random() * height * 0.4,
            vx: -(7 + Math.random() * 4),
            vy: 3 + Math.random() * 2,
            life: 0,
          };
          nextShot = now + 4000 + Math.random() * 5000;
        }

        if (shooting) {
          shooting.life += 1;
          shooting.x += shooting.vx;
          shooting.y += shooting.vy;
          const alpha = Math.max(0, 1 - shooting.life / 55);
          const tail = ctx.createLinearGradient(
            shooting.x,
            shooting.y,
            shooting.x - shooting.vx * 14,
            shooting.y - shooting.vy * 14
          );
          tail.addColorStop(0, `rgba(255, 240, 200, ${alpha})`);
          tail.addColorStop(1, "rgba(255, 240, 200, 0)");
          ctx.strokeStyle = tail;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * 14, shooting.y - shooting.vy * 14);
          ctx.stroke();
          if (alpha <= 0) shooting = null;
        }
      }

      if (running && !reduced) frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    // on met en pause quand le hero n'est plus visible (économie de batterie)
    const visibility = new IntersectionObserver(([entry]) => {
      const wasRunning = running;
      running = entry.isIntersecting;
      if (running && !wasRunning && !reduced) frame = requestAnimationFrame(draw);
    });

    resize();
    frame = requestAnimationFrame(draw);
    visibility.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}

/* =========================================================
   3. COMPTEUR ANIMÉ
   ========================================================= */

export function CountUp({
  from = 0,
  to,
  duration = 1600,
  start = true,
  delay = 0,
  onView = false,
}) {
  const [value, setValue] = useState(from);
  const [seen, setSeen] = useState(!onView);
  const spanRef = useRef(null);

  // option : ne démarre que lorsque le nombre arrive à l'écran
  useEffect(() => {
    if (!onView || !spanRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(spanRef.current);
    return () => io.disconnect();
  }, [onView]);

  useEffect(() => {
    if (!start || !seen) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }

    let frame;
    const timer = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        setValue(Math.round(from + (to - from) * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [from, to, duration, start, seen, delay]);

  return (
    <span ref={spanRef} className="count">
      {value}
    </span>
  );
}

/* =========================================================
   4. BARRE DE PROGRESSION DU DÉFILEMENT
   ========================================================= */

export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let frame;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}

/* =========================================================
   5. INTERACTIONS : parallaxe souris, défilement du hero,
      halo + inclinaison 3D des cartes, bouton magnétique,
      barre de navigation compacte au défilement
   ========================================================= */

export function useMotionEffects(enabled) {
  useEffect(() => {
    if (!enabled) return;

    const reduced = prefersReducedMotion();
    const touch = isTouch();
    const root = document.documentElement;
    const hero = document.querySelector(".hero");
    const navbar = document.querySelector(".navbar");
    const cleanups = [];

    /* --- défilement : le hero s'efface, la navbar se compacte --- */
    let scrollFrame;
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (hero && !reduced) {
          const p = Math.min(y / (hero.offsetHeight * 0.85), 1);
          hero.style.setProperty("--hero-p", p.toFixed(3));
        }
        navbar?.classList.toggle("navbar--scrolled", y > 40);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => {
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", onScroll);
    });

    if (reduced || touch) {
      return () => cleanups.forEach((fn) => fn());
    }

    /* --- parallaxe de la planète et des cartes flottantes --- */
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let parallaxFrame;
    const onPointer = (e) => {
      target = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    const loop = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      root.style.setProperty("--px", current.x.toFixed(3));
      root.style.setProperty("--py", current.y.toFixed(3));
      parallaxFrame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onPointer);
    parallaxFrame = requestAnimationFrame(loop);
    cleanups.push(() => {
      cancelAnimationFrame(parallaxFrame);
      window.removeEventListener("pointermove", onPointer);
    });

    /* --- cartes : halo qui suit la souris + inclinaison 3D --- */
    const cards = document.querySelectorAll(".room-card, .period-card");
    cards.forEach((card) => {
      const move = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
        card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      };
      const leave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.classList.add("tilt");
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    /* --- boutons magnétiques --- */
    const magnets = document.querySelectorAll(".primary-button, .secondary-button, .nav-button");
    magnets.forEach((btn) => {
      const move = (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        btn.style.translate = `${x * 0.18}px ${y * 0.28}px`;
      };
      const leave = () => {
        btn.style.translate = "0 0";
      };
      btn.classList.add("magnetic");
      btn.addEventListener("pointermove", move);
      btn.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        btn.removeEventListener("pointermove", move);
        btn.removeEventListener("pointerleave", leave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [enabled]);
}

/* =========================================================
   6. TERRE EN 3D (canvas) — vraie texture NASA Blue Marble,
      rotation continue, lumières des villes côté nuit,
      on peut la faire tourner à la souris ou au doigt.
   ========================================================= */

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const readPixels = (img) => {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const cx = c.getContext("2d", { willReadFrequently: true });
  cx.drawImage(img, 0, 0);
  return cx.getImageData(0, 0, c.width, c.height);
};

export function Earth({ daySrc, nightSrc, speed = 0.12 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();

    let cancelled = false;
    let frame;
    let running = true;
    let day;
    let night;
    let out;
    let size = 0;
    let pix; // indices des pixels dans le disque
    let u0; // longitude de base
    let vRow; // ligne de texture
    let light; // éclairage jour/nuit
    let shade; // assombrissement du bord
    let rim; // halo atmosphérique
    let alpha; // anticrénelage du bord

    let rotation = 0.6;
    let velocity = speed;
    let dragging = false;
    let lastX = 0;
    let last = performance.now();

    const prepare = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const css = canvas.clientWidth || 300;
      size = Math.min(Math.round(css * dpr), 640);
      canvas.width = size;
      canvas.height = size;
      out = ctx.createImageData(size, size);

      const TW = day.width;
      const TH = day.height;
      const r = size / 2;
      const tilt = (-23.4 * Math.PI) / 180;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      // soleil en haut à gauche, légèrement devant
      let L = [-0.78, -0.36, 0.52];
      const ln = Math.hypot(...L);
      L = L.map((v) => v / ln);

      const list = [];
      const aU = [];
      const aV = [];
      const aL = [];
      const aS = [];
      const aR = [];
      const aA = [];

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const nx = (x + 0.5 - r) / r;
          const ny = (y + 0.5 - r) / r;
          const d2 = nx * nx + ny * ny;
          if (d2 > 1) continue;
          const nz = Math.sqrt(1 - d2);

          // inclinaison de l'axe terrestre
          const X = nx * ct - ny * st;
          const Y = nx * st + ny * ct;

          const lat = Math.asin(-Y);
          const lon = Math.atan2(X, nz);

          const dot = nx * L[0] + ny * L[1] + nz * L[2];
          const t = Math.min(Math.max((dot + 0.12) / 0.4, 0), 1);
          const dayAmount = t * t * (3 - 2 * t);

          list.push((y * size + x) * 4);
          aU.push((lon / (2 * Math.PI) + 0.5) * TW);
          aV.push(Math.min(TH - 1, Math.floor((0.5 - lat / Math.PI) * TH)) * TW);
          aL.push(dayAmount);
          aS.push(0.55 + 0.45 * Math.sqrt(nz) + Math.max(dot, 0) * 0.25);
          aR.push(Math.pow(1 - nz, 3));
          aA.push(Math.min(1, (1 - Math.sqrt(d2)) * r * 1.5) * 255);
        }
      }

      pix = Int32Array.from(list);
      u0 = Float32Array.from(aU);
      vRow = Int32Array.from(aV);
      light = Float32Array.from(aL);
      shade = Float32Array.from(aS);
      rim = Float32Array.from(aR);
      alpha = Uint8ClampedArray.from(aA);
    };

    const render = () => {
      const TW = day.width;
      const D = day.data;
      const N = night.data;
      const O = out.data;
      const offset = (rotation / (2 * Math.PI)) * TW;

      for (let i = 0; i < pix.length; i++) {
        let u = (u0[i] - offset) % TW;
        if (u < 0) u += TW;
        const ti = (vRow[i] + (u | 0)) * 4;
        const l = light[i];
        const s = shade[i];
        const n = (1 - l) * 1.7;
        const a = rim[i];
        const o = pix[i];

        O[o] = D[ti] * l * s + N[ti] * n + a * 60 * l;
        O[o + 1] = D[ti + 1] * l * s + N[ti + 1] * n * 0.85 + a * 170 * l;
        O[o + 2] = D[ti + 2] * l * s + N[ti + 2] * n * 0.6 + a * 230 * (0.25 + l);
        O[o + 3] = alpha[i];
      }
      ctx.putImageData(out, 0, 0);
    };

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dragging) {
        velocity += (speed - velocity) * 0.02; // retour en douceur à la vitesse normale
        rotation += velocity * dt;
      }
      render();
      if (running && !reduced) frame = requestAnimationFrame(loop);
    };

    /* --- rotation à la souris / au doigt --- */
    const down = (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const move = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const delta = (dx / canvas.clientWidth) * Math.PI;
      rotation += delta;
      velocity = delta * 30;
      if (reduced) render();
    };
    const up = () => {
      dragging = false;
    };

    const onResize = () => {
      if (!day) return;
      prepare();
      render();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting;
      if (running && !was && !reduced && day) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });

    Promise.all([loadImage(daySrc), loadImage(nightSrc)])
      .then(([d, n]) => {
        if (cancelled) return;
        day = readPixels(d);
        night = readPixels(n);
        prepare();
        render();
        canvas.classList.add("is-loaded");
        last = performance.now();
        if (!reduced) frame = requestAnimationFrame(loop);
      })
      .catch(() => canvas.classList.add("is-error"));

    visibility.observe(canvas);
    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [daySrc, nightSrc, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="earth-canvas"
      aria-label="La Terre qui tourne — faites-la glisser pour la faire tourner"
      role="img"
    />
  );
}

/* =========================================================
   7. APPARITION AU DÉFILEMENT — utilisable sur toutes les pages
      .reveal       → ajoute .visible
      .reveal-media → ajoute .in-view (images)
   ========================================================= */

export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll(
      ".reveal:not(.visible), .reveal-media:not(.in-view)"
    );

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add("visible", "in-view"));
      return;
    }

    // Une image cachée par un rideau (clip-path) a une surface visible nulle :
    // on surveille donc son parent, et on pose la classe sur l'image elle-même.
    const targets = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = targets.get(entry.target);
          el.classList.add(el.classList.contains("reveal") ? "visible" : "in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    els.forEach((el) => {
      const watched =
        el.classList.contains("reveal-media") && el.parentElement
          ? el.parentElement
          : el;
      targets.set(watched, el);
      observer.observe(watched);
    });
    return () => observer.disconnect();
  }, [key]);
}

/* =========================================================
   8. IMAGE ANIMÉE : chargement scintillant, dévoilement en
      rideau, zoom lent (Ken Burns) et parallaxe au défilement
   ========================================================= */

export function RevealImage({ src, alt, className = "" }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth) setLoaded(true);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || prefersReducedMotion()) return;

    let frame;
    let active = false;
    const update = () => {
      const r = img.parentElement.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 → 1
      img.style.setProperty("--img-shift", `${(-p * 7).toFixed(2)}%`);
    };
    const onScroll = () => {
      if (!active) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) update();
    });

    io.observe(img.parentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`reveal-img ${loaded ? "is-loaded" : ""} ${className}`}
    />
  );
}
