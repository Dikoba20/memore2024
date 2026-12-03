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

export function CountUp({ from = 0, to, duration = 1600, start = true, delay = 0 }) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!start) return;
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
  }, [from, to, duration, start, delay]);

  return <>{value}</>;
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
