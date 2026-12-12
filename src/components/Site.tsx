"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import Galaxy from "./Galaxy";
import Cursor from "./Cursor";
import SkillSphere from "./SkillSphere";
import {
  profile,
  socials,
  stats,
  research,
  projects,
  skillGroups,
  coding,
  achievements,
  education,
  coursework,
} from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const nav = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "arena", label: "Arena" },
  { id: "contact", label: "Contact" },
];

function Words({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

function Letters({ text }: { text: string }) {
  return (
    <span className="line">
      {text.split("").map((c, i) => (
        <span key={i} className="ch">
          {c}
        </span>
      ))}
    </span>
  );
}

const glyphs = "!<>-_\\/[]{}=+*^?#01";

function Scramble({ items }: { items: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let i = 0;
    let frame = 0;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const run = (to: string) => {
      const from = el.textContent ?? "";
      const len = Math.max(from.length, to.length);
      const q = Array.from({ length: len }, (_, k) => {
        const start = Math.floor(Math.random() * 18);
        return { from: from[k] ?? "", to: to[k] ?? "", start, end: start + 10 + Math.floor(Math.random() * 18) };
      });
      frame = 0;
      const step = () => {
        let out = "";
        let done = 0;
        for (const c of q) {
          if (frame >= c.end) {
            done++;
            out += c.to;
          } else if (frame >= c.start) {
            out += glyphs[Math.floor(Math.random() * glyphs.length)];
          } else out += c.from;
        }
        el.textContent = out;
        frame++;
        if (done < q.length) raf = requestAnimationFrame(step);
        else timer = setTimeout(() => run(items[(i = (i + 1) % items.length)]), 2200);
      };
      step();
    };
    timer = setTimeout(() => run(items[(i = 1)]), 3600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [items]);
  return (
    <span ref={ref} className="scramble">
      {items[0]}
    </span>
  );
}

function Star() {
  return (
    <svg className="star" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" />
      <circle className="orbit" cx="20" cy="20" r="17" />
    </svg>
  );
}

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || " "}</span>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [copied, setCopied] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenu(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);

      // Loader and hero intro
      const intro = gsap.timeline();
      const count = { v: 0 };
      intro
        .to(count, {
          v: 100,
          duration: reduce ? 0.2 : 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            const el = q(".loader-num")[0];
            if (el) el.textContent = String(Math.round(count.v)).padStart(3, "0");
          },
        })
        .to(".loader-bar i", { scaleX: 1, duration: reduce ? 0.2 : 1.6, ease: "power2.inOut" }, 0)
        .to(".loader", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.15")
        .from(".hero .ch", { yPercent: 115, rotate: 8, duration: 1.1, ease: "expo.out", stagger: 0.035 }, "-=0.45")
        .from(".hero .fade", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, "-=0.8")
        .from(".topbar", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" }, "<");

      // Stage switching for the galaxy
      q("[data-stage]").forEach((sec) => {
        const stage = Number((sec as HTMLElement).dataset.stage);
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) window.dispatchEvent(new CustomEvent("galaxy:stage", { detail: stage }));
          },
        });
      });

      // Scroll progress
      gsap.to(".progress i", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // Hero parallax out
      gsap.to(".hero-inner", {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      if (reduce) return;

      // Word by word reveals
      q(".reveal").forEach((p) => {
        gsap.fromTo(
          (p as HTMLElement).querySelectorAll(".w"),
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });

      // Generic fade ups
      ScrollTrigger.batch(".up", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.1 }),
      });
      gsap.set(".up", { opacity: 0 });

      // Section titles slide
      q(".title").forEach((t) => {
        gsap.from((t as HTMLElement).querySelectorAll(".ch"), {
          yPercent: 110,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.02,
          scrollTrigger: { trigger: t, start: "top 85%" },
        });
      });

      // Counters
      q("[data-count]").forEach((el) => {
        const h = el as HTMLElement;
        const to = Number(h.dataset.count);
        const dec = Number(h.dataset.dec || 0);
        const o = { v: 0 };
        gsap.to(o, {
          v: to,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 90%" },
          onUpdate: () => (h.textContent = o.v.toFixed(dec)),
        });
      });

      // Research pipeline
      gsap.fromTo(
        ".pipe-line i",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pipe", start: "top 75%", end: "bottom 50%", scrub: true } }
      );
      gsap.from(".node", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".pipe", start: "top 75%" },
      });
      q(".bar i").forEach((b) => {
        gsap.fromTo(
          b,
          { scaleX: 0 },
          { scaleX: Number((b as HTMLElement).dataset.v), duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 90%" } }
        );
      });
      gsap.fromTo(
        ".f1-ring circle.val",
        { strokeDashoffset: 314 },
        {
          strokeDashoffset: 314 * (1 - research.f1.to),
          duration: 2,
          ease: "expo.out",
          scrollTrigger: { trigger: ".f1-ring", start: "top 85%" },
        }
      );

      // Horizontal work track on wide screens
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const track = q(".track")[0] as HTMLElement;
        const sec = q(".work")[0] as HTMLElement;
        if (!track || !sec) return;
        const dist = () => track.scrollWidth - window.innerWidth + 48;
        const tw = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        q(".card .shot").forEach((s) => {
          gsap.fromTo(
            s,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: s, containerAnimation: tw, start: "left right", end: "right left", scrub: true },
            }
          );
        });
      });

      // Arena rating bars
      q(".rating i").forEach((b) => {
        gsap.fromTo(
          b,
          { scaleX: 0 },
          { scaleX: Number((b as HTMLElement).dataset.v), duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 92%" } }
        );
      });

      // Big contact text
      gsap.fromTo(
        ".outro .huge",
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: ".outro", start: "top 85%", end: "top 30%", scrub: true } }
      );
      gsap.to(".marquee-inner", {
        xPercent: -50,
        ease: "none",
        repeat: -1,
        duration: 22,
      });
    },
    { scope: root }
  );

  // Tilt and magnetic hovers
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rx(-py * 10);
        ry(px * 12);
        el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
    document.querySelectorAll<HTMLElement>(".magnet").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.35);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  const year = 2026;

  return (
    <div ref={root}>
      <div className="loader" aria-hidden="true">
        <div className="loader-top">
          <span className="loader-handle">
            <Star /> stellarZyon
          </span>
          <span>Saptarshi Sau, portfolio {year}</span>
        </div>
        <div className="loader-num">000</div>
        <div className="loader-bar">
          <i />
        </div>
      </div>

      <Galaxy />
      <div className="sky-glow" aria-hidden="true" />
      <div className="shooting" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />

      <header className="topbar">
        <a href="#top" className="logo" onClick={(e) => go(e, "top")} aria-label="stellarZyon, back to top">
          <Star />
          <span className="logo-text" aria-hidden="true">
            {"stellarZyon".split("").map((c, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {c}
              </span>
            ))}
          </span>
        </a>
        <nav className={menu ? "open" : ""} aria-label="Sections">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
              {n.label}
            </a>
          ))}
          <a className="nav-extra" href={profile.calendar} target="_blank" rel="noreferrer">
            Book a call
          </a>
        </nav>
        <a className="book magnet" href={profile.calendar} target="_blank" rel="noreferrer">
          Book a call
        </a>
        <a className="hire magnet" href={profile.resume} target="_blank" rel="noreferrer" data-cursor="PDF">
          Resume <span aria-hidden="true">↓</span>
        </a>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <i />
          <i />
        </button>
        <div className="progress">
          <i />
        </div>
      </header>

      <main>
        <section className="hero" id="top" data-stage="0">
          <div className="hero-inner">
            <div className="hero-tags fade">
              <p className="kicker">
                <span className="pulse" /> Open to internships for 2027
              </p>
              <p className="kicker aka">
                a.k.a. <span className="aka-name">stellarZyon</span>
              </p>
            </div>
            <h1 className="name" aria-label={profile.name}>
              <Letters text={profile.first} />
              <Letters text={profile.last} />
            </h1>
            <div className="hero-row fade">
              <p className="role">
                <Scramble items={profile.roles} />
              </p>
              <p className="hero-blurb">
                IT undergrad at Jadavpur University. I build full-stack products and research why LLM agents fail.
              </p>
            </div>
            <div className="hero-foot fade">
              <span>{profile.location}</span>
              <span className="hint">Move, click, scroll. The galaxy listens.</span>
              <span>
                Scroll <i className="arrow" />
              </span>
            </div>
          </div>
        </section>

        <section className="about band" id="about" data-stage="1">
          <div className="wrap">
            <h2 className="title">
              <Letters text="About" />
            </h2>
            <Words
              className="reveal big"
              text="I'm Saptarshi, an IT undergrad at Jadavpur University who loves building things end to end. I ship full-stack web apps, research how AI agents reason and recover from mistakes, and sharpen my problem solving through competitive programming. I care about clean design, reliable systems and work that holds up in the real world."
            />
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat up">
                  <b>
                    <span data-count={s.value} data-dec={s.decimals}>
                      {s.value.toFixed(s.decimals)}
                    </span>
                    {s.suffix}
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="edu">
              {education.map((e) => (
                <div key={e.what} className="edu-row up">
                  <span className="edu-place">{e.place}</span>
                  <span className="edu-what">{e.what}</span>
                  <span className="edu-when">{e.when}</span>
                  <span className="edu-score">{e.score}</span>
                </div>
              ))}
            </div>
            <div className="course">
              <h3 className="sub up">Coursework</h3>
              <div className="course-grid">
                {coursework.map((c) => (
                  <div key={c.code} className="course-card up">
                    <span className="course-code">{c.code}</span>
                    <span className="course-name">{c.name}</span>
                    <span className="course-note">{c.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="research band" id="research" data-stage="2">
          <div className="wrap">
            <h2 className="title">
              <Letters text="Research" />
            </h2>
            <div className="r-head up">
              <div>
                <h3>{research.title}</h3>
                <p className="muted">
                  {research.role}, {research.org} · {research.period}
                </p>
              </div>
              <p className="lead">{research.summary}</p>
            </div>

            <div className="pipe">
              <div className="pipe-line">
                <i />
              </div>
              {research.pipeline.map((p, i) => (
                <div key={p.name} className="node tilt">
                  <span className="node-dot">{i + 1}</span>
                  <h4>{p.name}</h4>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>

            <div className="results">
              <div className="res up">
                <h4>Failed episodes rescued</h4>
                {research.findings[0].bars.map((b) => (
                  <div key={b.name} className="bar-row">
                    <div className="bar-label">
                      <span>{b.name}</span>
                      <b>
                        {b.value} of {b.of}
                      </b>
                    </div>
                    <div className="bar">
                      <i data-v={b.value / b.of} className={b.value > 5 ? "hot" : ""} />
                    </div>
                  </div>
                ))}
                <p className="muted small">{research.findings[0].note}. Telling the agent which step broke beats just trying again.</p>
              </div>
              <div className="res f1 up">
                <svg className="f1-ring" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="50" className="bg" />
                  <circle cx="60" cy="60" r="50" className="val" />
                </svg>
                <div className="f1-text">
                  <span className="muted small">Critic error F1</span>
                  <b>
                    0.01 → <span data-count={research.f1.to} data-dec="2">{research.f1.to}</span>
                  </b>
                  <span className="muted small">Qwen3-0.6B critic, LoRA fine-tuned on MLX</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work" id="work" data-stage="3">
          <div className="track">
            <div className="work-intro">
              <h2 className="title">
                <Letters text="Selected" />
                <Letters text="work" />
              </h2>
              <p className="lead">Two shipped products, built end to end, from the database to the last hover state.</p>
              <span className="muted small">Scroll to browse</span>
            </div>
            {projects.map((p) => (
              <article key={p.name} className="card tilt" style={{ "--acc": p.accent } as React.CSSProperties}>
                <div className="shot-wrap">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="shot" src={p.image} alt={`${p.name} storefront home page`} loading="lazy" />
                  ) : (
                    <div className="shot mock" aria-hidden="true">
                      <div className="mock-bar">
                        <i />
                        <i />
                        <i />
                        <span>iScribble · New post</span>
                      </div>
                      <div className="mock-body">
                        <div className="mock-tools">
                          <b>B</b>
                          <em>I</em>
                          <u>U</u>
                          <span>H1</span>
                          <span>Link</span>
                          <span>Image</span>
                        </div>
                        <h5>Notes from a 2 AM contest</h5>
                        <p className="typing">
                          The trick was never the data structure. It was noticing that the answer only changes when the
                          prefix minimum does...
                        </p>
                        <div className="mock-foot">
                          <span>Draft saved</span>
                          <span className="publish">Publish</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <span className="glare" />
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <h3>{p.name}</h3>
                    <span className="muted small">{p.period}</span>
                  </div>
                  <p className="tagline">{p.tagline}</p>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="links">
                    {p.live && (
                      <a className="btn magnet" href={p.live} target="_blank" rel="noreferrer" data-cursor="Open">
                        Live site
                      </a>
                    )}
                    {p.code && (
                      <a className="btn ghost magnet" href={p.code} target="_blank" rel="noreferrer" data-cursor="Code">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
            <a className="card more tilt" href="https://github.com/saptarshisau" target="_blank" rel="noreferrer" data-cursor="GitHub">
              <span className="more-big">More</span>
              <span className="lead">Experiments, contest code and everything else lives on GitHub.</span>
              <span className="btn">github.com/saptarshisau</span>
            </a>
          </div>
        </section>

        <section className="skills band" id="skills" data-stage="4">
          <div className="wrap skills-grid">
            <div>
              <h2 className="title">
                <Letters text="Toolkit" />
              </h2>
              <p className="lead up">Drag the sphere. Everything I reach for when building, training or competing.</p>
              <div className="groups">
                {skillGroups.map((g, i) => (
                  <div key={g.name} className="group up">
                    <span className={`gname g${i}`}>{g.name}</span>
                    <span className="gitems">{g.items.join(" · ")}</span>
                  </div>
                ))}
              </div>
            </div>
            <SkillSphere />
          </div>
        </section>

        <section className="arena band" id="arena" data-stage="4">
          <div className="wrap">
            <h2 className="title">
              <Letters text="Arena" />
            </h2>
            <p className="lead up">Competitive programming is where I learned to think fast and be wrong quickly.</p>
            <div className="cp">
              {coding.map((c) => (
                <a key={c.site} href={c.href} target="_blank" rel="noreferrer" className="cp-card tilt up" data-cursor="Profile">
                  <span className="cp-site">{c.site}</span>
                  <span className="cp-title">{c.title}</span>
                  {c.rating ? (
                    <>
                      <span className="cp-rating">
                        <b data-count={c.rating}>{c.rating}</b> {c.ratingLabel}
                      </span>
                      <span className="rating">
                        <i data-v={c.rating / c.max} />
                      </span>
                    </>
                  ) : (
                    <span className="cp-rating">
                      <b>DSA</b> practice
                    </span>
                  )}
                  <span className="cp-detail">{c.detail}</span>
                  <span className="cp-go">@{c.href.split("/").filter(Boolean).pop()} ↗</span>
                </a>
              ))}
            </div>
            <div className="wins">
              {achievements.map((a) => (
                <div key={a.text} className="win up">
                  <b>{a.big}</b>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="outro" id="contact" data-stage="0">
          <div className="marquee" aria-hidden="true">
            <div className="marquee-inner">
              {Array.from({ length: 2 }).map((_, k) => (
                <span key={k}>
                  Let&apos;s build something <em>✦</em> Let&apos;s build something <em>✦</em>{" "}
                </span>
              ))}
            </div>
          </div>
          <div className="wrap contact">
            <p className="huge">Have an idea, a role or a hard problem?</p>
            <div className="cta-row">
              <a className="cta magnet" href={profile.gmail} target="_blank" rel="noreferrer" data-cursor="Write">
                Write to me
              </a>
              <a className="btn-cal magnet" href={profile.calendar} target="_blank" rel="noreferrer" data-cursor="Book">
                Schedule a meet
              </a>
              <a className="btn-cal ghost magnet" href={profile.resume} target="_blank" rel="noreferrer" data-cursor="PDF">
                Download resume
              </a>
              <button className="copy magnet" onClick={copy} data-cursor="Copy">
                {copied ? "Copied" : profile.email}
              </button>
            </div>
            <div className="socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social">
                  <span>{s.label}</span>
                  <span className="muted">{s.handle}</span>
                  <i>↗</i>
                </a>
              ))}
            </div>
          </div>
          <footer className="foot wrap">
            <span>© {year} {profile.name}</span>
            <span>
              Kolkata, <Clock />
            </span>
          </footer>
        </section>
      </main>
    </div>
  );
}
