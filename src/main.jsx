import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "superman",
    title: "Superman & Lois",
    category: "VFX",
    studio: "FRAME LAB STUDIOS",
    type: "Episodic · Compositing",
    image: "hero.webp",
    start: 0,
    year: "2021–2023",
    description:
      "Episodic compositing at Frame Lab Studios, with a workflow spanning Nuke, deep compositing, and Unreal Engine. This excerpt is from my existing demo reel.",
  },
  {
    id: "pacific",
    title: "Pacific Rim",
    category: "VFX",
    studio: "INDUSTRIAL LIGHT & MAGIC",
    type: "Feature · Digital artistry",
    image: "pacific-rim.webp",
    start: 26,
    year: "2012–2014",
    description:
      "Selected feature work from my time as a Digital Artist at Industrial Light & Magic. Watch the sequence in my existing demo reel.",
  },
  {
    id: "unreal",
    title: "Beyond the frame",
    category: "Real-time",
    studio: "MELCHER STUDIOS",
    type: "Unreal Engine · Immersive experiences",
    image: "unreal.webp",
    start: 47,
    year: "2017–2021",
    description:
      "My real-time practice includes Unreal Engine, VR development, and Unreal HDA workflows. This part of my reel offers a look inside those interactive worlds.",
  },
  {
    id: "tmnt",
    title: "Teenage Mutant Ninja Turtles",
    category: "VFX",
    studio: "INDUSTRIAL LIGHT & MAGIC",
    type: "Feature · Digital artistry",
    image: "tmnt.webp",
    start: 34,
    year: "2012–2014",
    description:
      "A selection of feature work from my Digital Artist role at Industrial Light & Magic, shown in the context of my demo reel.",
  },
];
const photos = [
  {
    src: "kyoto.webp",
    title: "Through the gates",
    place: "Japan",
    alt: "A path winding through rows of red torii gates in Japan",
  },
  {
    src: "thailand.webp",
    title: "A different perspective",
    place: "Thailand",
    alt: "A traveler in a wide-brimmed hat looking up at an ornate staircase",
  },
  {
    src: "pelican.webp",
    title: "A moment in flight",
    place: "Photography",
    alt: "A pelican in flight against a pale blue sky",
  },
];
const artworks = [
  {
    src: "bianca-identity.webp",
    title: "A personal signature",
    place: "Personal identity",
    alt: "Bianca Lemus multimedia designer identity in yellow script with a radiating circular motif",
    description:
      "A personal identity from my original portfolio: expressive lettering, warm yellow, and a radiating graphic mark.",
  },
  {
    src: "rose-study.webp",
    title: "In full bloom",
    place: "Visual design",
    alt: "A composition of deep red roses and green leaves against a dark background",
    description:
      "A rose composition from my original portfolio, exploring color, texture, and repeating forms.",
  },
];
const credits = [
  [
    "2025—NOW",
    "Imagine Create Media",
    "Lead Compositor",
    "LouiMax · Episode 2",
  ],
  [
    "2025",
    "Digital Domain",
    "Compositor",
    "The Conjuring: Last Rites · Way of the Warrior Kid",
  ],
  ["2024—2025", "Imagine Create Media", "Compositor", "LouiMax · Episode 1"],
  [
    "2023",
    "Scanline VFX",
    "Compositor",
    "YuYu Hakusho · Avatar: The Last Airbender",
  ],
];

function MobileCredits() {
  const [flipped, setFlipped] = useState(null);

  return (
    <div className="mobile-credits">
      <p>Tap to flip · Swipe for more</p>
      <div className="credit-track">
        {credits.map(([year, studio, role, project], index) => (
          <button
            key={studio + year}
            className="credit-card"
            aria-pressed={flipped === index}
            aria-label={`${studio}, ${year}, ${role}, ${project}. Flip credit`}
            onClick={() => setFlipped(flipped === index ? null : index)}
          >
            <span className="credit-face">
              <small>{year}</small>
              {studio}
            </span>
            <span className="credit-face credit-back">
              <small>{role}</small>
              {project}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <span className="arrow-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M5 19 19 5M5 5h14v14" />
      </svg>
    </span>
  );
}
function Star() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M32 5v54M5 32h54M13 13l38 38M13 51l38-38" />
    </svg>
  );
}
function Play() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m6 3 11 7-11 7z" />
    </svg>
  );
}
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  return reduced;
}

function MediaDialog({ item, onClose }) {
  const ref = useRef(null);
  const video = useRef(null);
  const [photoIndex, setPhotoIndex] = useState(item.photoIndex ?? 0);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, []);
  const collection = item.kind === "art" ? artworks : photos;
  const photo = collection[photoIndex];
  const photoMode = item.kind === "photo" || item.kind === "art";
  const imageLabel = item.kind === "art" ? "artwork" : "photograph";
  const move = (delta) =>
    setPhotoIndex((i) => (i + delta + collection.length) % collection.length);
  return (
    <dialog
      ref={ref}
      className="media-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      onKeyDown={(e) => {
        if (photoMode && e.key === "ArrowRight") {
          e.preventDefault();
          move(1);
        }
        if (photoMode && e.key === "ArrowLeft") {
          e.preventDefault();
          move(-1);
        }
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-top">
          <span className="eyebrow">
            {photoMode
              ? item.kind === "art"
                ? "THE CREATIVE STUDIO"
                : "THROUGH MY LENS"
              : item.studio || "SELECTED WORK · DEMO REEL"}
          </span>
          <button
            className="icon-button"
            autoFocus
            onClick={() => ref.current.close()}
            aria-label="Close viewer"
          >
            ✕
          </button>
        </div>
        <h2 id="dialog-title">{photoMode ? photo.title : item.title}</h2>
        {photoMode ? (
          <img
            className="dialog-photo"
            src={"/media/" + photo.src}
            alt={photo.alt}
          />
        ) : (
          <video
            ref={video}
            controls
            playsInline
            preload="metadata"
            poster={"/media/" + (item.image || "hero.webp")}
            onLoadedMetadata={() => {
              if (video.current) video.current.currentTime = item.start || 0;
            }}
            aria-label={item.title + " demo reel excerpt"}
          >
            <source src="/media/reel.mp4" type="video/mp4" />
            Your browser cannot play the reel.{" "}
            <a href="https://vimeo.com/932668897">Watch on Vimeo</a>.
          </video>
        )}
        {photoMode ? (
          <div className="image-details">
            {photo.description && (
              <p className="artwork-description">{photo.description}</p>
            )}
            <div className="photo-controls">
              <button
                onClick={() => move(-1)}
                aria-label={"Previous " + imageLabel}
              >
                ←
              </button>
              <p aria-live="polite">
                {photo.place} · {photoIndex + 1} / {collection.length}
              </p>
              <button onClick={() => move(1)} aria-label={"Next " + imageLabel}>
                →
              </button>
            </div>
          </div>
        ) : (
          <div className="dialog-caption">
            <p>
              {item.description ||
                "A selection of my compositing, feature, and real-time work. Use the player controls to explore the full reel."}
            </p>
            <a
              href="https://vimeo.com/932668897"
              target="_blank"
              rel="noreferrer"
            >
              View on Vimeo <Arrow />
            </a>
          </div>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const root = useRef(null),
    heroVideo = useRef(null);
  const reduced = useReducedMotion();
  const [motionPaused, setMotionPaused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All work");
  const [studioCategory, setStudioCategory] = useState("design");
  const [active, setActive] = useState(null);
  const [videoError, setVideoError] = useState(false);
  const lowData = Boolean(navigator.connection?.saveData);
  const animateVideo = !reduced && !motionPaused && !lowData;
  const visible = projects.filter(
    (p) => filter === "All work" || p.category === filter,
  );
  useEffect(() => {
    if (!heroVideo.current) return;
    const v = heroVideo.current;
    if (animateVideo) {
      v.play().catch(() => setVideoPlaying(false));
    } else v.pause();
  }, [animateVideo]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo(
          ".hero-line-inner",
          { yPercent: 110, rotate: 2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.15,
            stagger: 0.13,
            ease: "power4.out",
            delay: 0.1,
          },
        );
        gsap.fromTo(
          ".hero-intro,.hero-kicker",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.45, stagger: 0.1 },
        );
        gsap.fromTo(
          ".film-stage",
          { scale: 0.94 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: ".film-wrap",
              start: "top 85%",
              end: "top 15%",
              scrub: 1,
            },
          },
        );
        gsap.to(".film-image", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".film-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.utils.toArray("[data-reveal]").forEach((el) =>
          gsap.fromTo(
            el,
            { opacity: 0, y: 38 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 94%", once: true },
            },
          ),
        );
      }, root);
      return () => context.revert();
    });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter, studioCategory]);
  const openReel = () =>
    setActive({
      kind: "video",
      title: "A little movie magic.",
      image: "hero.webp",
      start: 0,
    });
  const closeMenu = () => setMenu(false);
  return (
    <div ref={root}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bianca Lemus home">
          bianca lemus
          <span className="brand-star" aria-hidden="true">
            <Star />
          </span>
        </a>
        <nav
          className={menu ? "main-nav is-open" : "main-nav"}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="#work" onClick={closeMenu}>
            Selected work
          </a>
          <a href="#studio" onClick={closeMenu}>
            Design & painting
          </a>
          <a href="#about" onClick={closeMenu}>
            About me
          </a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let’s talk <Arrow />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          aria-controls="main-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close −" : "Menu +"}
        </button>
      </header>
      <main id="main">
        <section className="hero section-shell" id="home">
          <div className="hero-kicker">
            <span className="eyebrow">COMPOSITOR & VFX GENERALIST</span>
            <span className="location">
              <span className="status-dot" /> BASED IN VANCOUVER, BC
            </span>
          </div>
          <div className="hero-heading">
            <h1>
              <span className="hero-line">
                <span className="hero-line-inner">A little magic.</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner">
                  A lot of <em>craft.</em>
                </span>
              </span>
            </h1>
            <span className="hero-spark" aria-hidden="true">
              <Star />
            </span>
          </div>
          <div className="hero-intro">
            <p>
              I bring the impossible into focus.
              <br />
              From the big screen to worlds you can step inside.
            </p>
            <button className="pill-button yellow" onClick={openReel}>
              <span className="play-icon" aria-hidden="true">
                <Play />
              </span>{" "}
              Watch my reel <span className="button-detail">01:07</span>
            </button>
            <a className="explore-link" href="#work">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section
          className="film-wrap"
          aria-label="A glimpse of my compositing work"
        >
          <div className="film-stage">
            <div className="film-image">
              <img
                src="/media/hero.webp"
                alt="A frame from Bianca’s Superman & Lois compositing reel"
                fetchPriority="high"
                width="1600"
                height="900"
              />
              {!reduced && !lowData && !videoError && (
                <video
                  ref={heroVideo}
                  muted
                  playsInline
                  loop
                  preload="none"
                  poster="/media/hero.webp"
                  onPlay={() => setVideoPlaying(true)}
                  onPause={() => setVideoPlaying(false)}
                  onError={() => setVideoError(true)}
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <source src="/media/hero-loop.mp4" type="video/mp4" />
                </video>
              )}
            </div>
            <div className="film-shade" />
            <div className="film-top">
              <span className="eyebrow">THE ART OF MAKING IT BELIEVABLE.</span>
              <span className="film-counter">01 / SELECTED REEL</span>
            </div>
            <button
              className="film-play"
              onClick={openReel}
              aria-label="Open full demo reel"
            >
              <span aria-hidden="true">
                <Play />
              </span>
            </button>
            <div className="film-bottom">
              <div>
                <p>
                  Every detail.
                  <br />
                  <em>Part of the story.</em>
                </p>
                <span>SUPERMAN & LOIS · FRAME LAB STUDIOS</span>
              </div>
              {!reduced && !lowData && !videoError && (
                <button
                  className="motion-button"
                  onClick={() => {
                    if (!videoPlaying && !motionPaused) {
                      heroVideo.current
                        ?.play()
                        .catch(() => setVideoError(true));
                    } else setMotionPaused(!motionPaused);
                  }}
                  aria-label={
                    videoPlaying
                      ? "Pause background video"
                      : "Play background video"
                  }
                >
                  <span aria-hidden="true">{videoPlaying ? "Ⅱ" : "▶"}</span>
                </button>
              )}
            </div>
          </div>
        </section>
        <section id="work" className="work-section section-shell">
          <div className="section-label" data-reveal>
            <span className="eyebrow">
              <span className="little-star">
                <Star />
              </span>{" "}
              SELECTED WORK
            </span>
            <span className="eyebrow faded">01 — THE PORTFOLIO</span>
          </div>
          <div className="section-title-row" data-reveal>
            <h2>
              Imagined.
              <br />
              <em>Then made real.</em>
            </h2>
            <div className="section-aside">
              <p>
                Compositing, digital artistry, and immersive worlds.
                <br />A few stories I’ve been part of.
              </p>
              <div
                className="filters"
                role="group"
                aria-label="Filter projects"
              >
                {["All work", "VFX", "Real-time"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="sr-only" role="status">
            {visible.length} projects shown
          </p>
          <div className="project-grid">
            {visible.map((p, i) => (
              <button
                className={
                  "project-card " + (p.id === "unreal" ? "warm-card" : "")
                }
                key={p.id}
                onClick={() => setActive({ ...p, kind: "video" })}
                aria-label={"Explore " + p.title}
              >
                <div className="project-image">
                  <img
                    src={"/media/" + p.image}
                    alt=""
                    loading="lazy"
                    width="1100"
                    height="619"
                  />
                  <span className="project-chip">
                    {p.category === "VFX" ? "COMPOSITING" : "REAL-TIME"}
                  </span>
                  <span className="project-open" aria-hidden="true">
                    <Arrow />
                  </span>
                  <span className="project-studio">{p.studio}</span>
                </div>
                <div className="project-caption">
                  <h3>{p.title}</h3>
                  <span>{p.type}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="work-footnote">
            <span>Selected excerpts from my existing reel.</span>
            <a
              href="https://vimeo.com/932668897"
              target="_blank"
              rel="noreferrer"
            >
              The full reel, on Vimeo <Arrow />
            </a>
          </div>
        </section>
        <section id="studio" className="studio-section">
          <div className="section-shell">
            <div className="section-label" data-reveal>
              <span className="eyebrow">
                <span className="little-star">
                  <Star />
                </span>{" "}
                THE CREATIVE STUDIO
              </span>
              <span className="eyebrow faded">02 — DESIGN & PAINTING</span>
            </div>
            <div className="studio-heading" data-reveal>
              <h2>
                Different mediums.
                <br />
                <em>The same curiosity.</em>
              </h2>
              <div>
                <p>
                  From a visual identity to a painted canvas.
                  <br />A creative practice that goes beyond the screen.
                </p>
                <a
                  className="text-link"
                  href="https://www.instagram.com/bianca.n.lemus/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Follow the studio on Instagram <Arrow />
                </a>
              </div>
            </div>
            <div
              className="studio-tabs"
              role="tablist"
              aria-label="Creative disciplines"
              onKeyDown={(e) => {
                if (
                  ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? "design"
                      : e.key === "End"
                        ? "painting"
                        : studioCategory === "design"
                          ? "painting"
                          : "design";
                  setStudioCategory(next);
                  document.getElementById("studio-tab-" + next)?.focus();
                }
              }}
            >
              {[
                ["design", "Graphic design"],
                ["painting", "Painting"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  id={"studio-tab-" + id}
                  role="tab"
                  aria-selected={studioCategory === id}
                  aria-controls={"studio-panel-" + id}
                  tabIndex={studioCategory === id ? 0 : -1}
                  onClick={() => setStudioCategory(id)}
                >
                  {label}
                  <span aria-hidden="true">
                    {id === "design" ? "01" : "02"}
                  </span>
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id={"studio-panel-" + studioCategory}
              aria-labelledby={"studio-tab-" + studioCategory}
              tabIndex={0}
              className="studio-panel"
              key={studioCategory}
            >
              {studioCategory === "design" ? (
                <div className="design-grid">
                  {artworks.map((art, i) => (
                    <button
                      key={art.src}
                      className={"design-card design-card-" + i}
                      onClick={() => setActive({ kind: "art", photoIndex: i })}
                      aria-label={"View artwork: " + art.title}
                    >
                      <div className="design-image">
                        <img
                          src={"/media/" + art.src}
                          alt={art.alt}
                          loading="lazy"
                        />
                        <span className="design-open">
                          <Arrow />
                        </span>
                      </div>
                      <div className="design-caption">
                        <h3>{art.title}</h3>
                        <span>{art.place}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="painting-panel">
                  <div className="canvas-note">
                    <span className="eyebrow">ACRYLICS · COLOR · TEXTURE</span>
                    <p>
                      A slower process.
                      <br />
                      <em>
                        A different kind
                        <br />
                        of magic.
                      </em>
                    </p>
                    <span className="canvas-star">
                      <Star />
                    </span>
                    <span className="canvas-label">
                      PAINTING COLLECTION · COMING SOON
                    </span>
                  </div>
                  <div className="painting-copy">
                    <span className="eyebrow">WHERE IT ALL BEGAN</span>
                    <h3>
                      Before pixels,
                      <br />
                      <em>there was paint.</em>
                    </h3>
                    <p>
                      My creative practice began with acrylic painting. That
                      love of color, texture, and making things by hand still
                      shapes the way I see and create.
                    </p>
                    <p>
                      I’m curating a selection of original paintings for this
                      space. In the meantime, explore my studio on Instagram.
                    </p>
                    <a
                      className="pill-button navy"
                      href="https://www.instagram.com/bianca.n.lemus/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit my art studio <Arrow />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="statement-section">
          <div className="section-shell">
            <p className="eyebrow" data-reveal>
              THE BEST EFFECTS DON’T ASK FOR ATTENTION.
            </p>
            <h2 data-reveal>
              They make you
              <br />
              <em>believe.</em>
              <span aria-hidden="true">
                <Star />
              </span>
            </h2>
            <p className="statement-note" data-reveal>
              A balance of technical precision,
              <br />a creative eye, and a little curiosity.
            </p>
          </div>
        </section>
        <section className="about-section section-shell" id="about">
          <div className="section-label" data-reveal>
            <span className="eyebrow">
              <span className="little-star">
                <Star />
              </span>{" "}
              THE PERSON BEHIND THE PIXELS
            </span>
            <span className="eyebrow faded">03 — ABOUT ME</span>
          </div>
          <div className="about-grid">
            <div className="portrait-wrap" data-reveal>
              <img
                src="/media/bianca.webp"
                alt="Bianca Lemus"
                loading="lazy"
                width="850"
                height="850"
              />
              <span className="portrait-tag">
                ARTIST. PROBLEM SOLVER. ALWAYS CURIOUS.
              </span>
              <span className="portrait-star" aria-hidden="true">
                <Star />
              </span>
            </div>
            <div className="about-copy" data-reveal>
              <span className="handwritten">Hi, I’m Bianca.</span>
              <h2>
                Creativity is
                <br />
                <em>in my blood.</em>
              </h2>
              <p>
                I started with acrylic paint and a love of making things. That
                curiosity led me to visual effects, graphic design, and the
                possibilities of real-time worlds.
              </p>
              <p>
                Today, I’m a Vancouver-based compositor and VFX generalist with
                experience in features, episodic television, and VR. I combine
                Nuke, deep compositing, and paint with Unreal Engine and
                AI-assisted workflows to bring stories to life.
              </p>
              <div className="skill-tags">
                {[
                  "Nuke",
                  "Deep compositing",
                  "Unreal Engine",
                  "Houdini",
                  "After Effects",
                  "ComfyUI / CopyCat",
                  "Python",
                ].map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/biancalemus-designer/"
                target="_blank"
                rel="noreferrer"
              >
                A little more about my journey <Arrow />
              </a>
            </div>
          </div>
        </section>
        <section className="credits-section section-shell">
          <div className="credits-heading" data-reveal>
            <h2>
              Good stories.
              <br />
              <em>Great company.</em>
            </h2>
            <p>
              A few recent chapters.
              <br />
              Built alongside talented teams.
            </p>
          </div>
          <MobileCredits />
          <div className="credits-list">
            {credits.map(([year, studio, role, credit]) => (
              <div className="credit-row" key={studio + year} data-reveal>
                <span className="credit-year">{year}</span>
                <h3>
                  {studio}
                  <span>{credit}</span>
                </h3>
                <span className="credit-role">{role}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="photo-section section-shell">
          <div className="section-label" data-reveal>
            <span className="eyebrow">
              <span className="little-star">
                <Star />
              </span>{" "}
              AWAY FROM THE TIMELINE
            </span>
            <span className="eyebrow faded">04 — THROUGH MY LENS</span>
          </div>
          <div className="photo-heading" data-reveal>
            <h2>
              Still curious.
              <br />
              <em>Even off screen.</em>
            </h2>
            <p>
              A few frames from the world outside.
              <br />
              Light, texture, and a different point of view.
            </p>
          </div>
          <div className="photo-grid">
            {photos.map((p, i) => (
              <button
                key={p.src}
                className={"photo-card photo-" + i}
                onClick={() => setActive({ kind: "photo", photoIndex: i })}
                aria-label={"View photograph: " + p.title}
                data-reveal
              >
                <img src={"/media/" + p.src} alt={p.alt} loading="lazy" />
                <span>
                  {p.title} <Arrow />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="section-shell">
            <div className="contact-kicker" data-reveal>
              <span className="eyebrow">
                <span className="status-dot" /> A GOOD PLACE TO START
              </span>
              <span className="eyebrow">
                VANCOUVER, BC · WORKING EVERYWHERE
              </span>
            </div>
            <h2 data-reveal>
              Let’s make
              <br />
              something <em>move.</em>
              <span aria-hidden="true">
                <Star />
              </span>
            </h2>
            <div className="contact-bottom" data-reveal>
              <p>
                A story to tell? A world to build?
                <br />
                I’d love to hear what you have in mind.
              </p>
              <a
                className="pill-button navy"
                href="mailto:bianca.n.lemus@gmail.com"
              >
                Say hello <Arrow />
              </a>
            </div>
            <a className="contact-email" href="mailto:bianca.n.lemus@gmail.com">
              bianca.n.lemus@gmail.com
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home">
          bianca lemus
          <span aria-hidden="true">
            <Star />
          </span>
        </a>
        <span>© {new Date().getFullYear()} Bianca Lemus</span>
        <div>
          <a
            href="https://www.linkedin.com/in/biancalemus-designer/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow />
          </a>
          <a
            href="https://vimeo.com/932668897"
            target="_blank"
            rel="noreferrer"
          >
            Vimeo <Arrow />
          </a>
          <a
            href="https://www.instagram.com/bianca.n.lemus/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram <Arrow />
          </a>
          <a href="#home" aria-label="Back to top">
            ↑
          </a>
        </div>
      </footer>
      {active && (
        <MediaDialog
          key={active.id || active.kind}
          item={active}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
