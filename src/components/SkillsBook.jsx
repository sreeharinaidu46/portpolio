// src/components/SkillsBook.jsx
import React, { useCallback, useEffect, useState } from "react";

/** Pages */
const PAGES = [
  {
    title: "Programming Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "C", "C++", "R", "SQL"],
  },
  {
    title: "Web & Frameworks",
    items: [
      "React.js",
      "Redux",
      "React Router v6",
      "Next.js",
      "Node.js",
      "Express.js",
      "React Hooks",
      "Material UI",
      "jQuery",
      "JSON",
      "Kafka",
      "React Native",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Docker",
      "Kubernetes",
      "Azure",
      "AWS",
      "Git",
      "GitLab CI/CD",
      "Postman",
      "Swagger",
      "Keycloak",
      "Linux CLI",
      "Babel",
      "Webpack",
      "Vite.js",
      "VS Code",
      "Jira",
    ],
  },
  {
    title: "Databases & QA",
    items: ["SQL", "MongoDB", "MySQL", "Dynatrace", "Cypress", "Jest", "LoadRunner", "Agile", "Scrum"],
  },
];

export default function SkillsBook() {
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState(false);

  // Desktop-only intro cover
  const isMobile = useIsMobile(820);
  const [showCover, setShowCover] = useState(() => !isMobile);
  const [coverTurning, setCoverTurning] = useState(false);

  useEffect(() => {
    if (isMobile) {
      setShowCover(false);
      setCoverTurning(false);
    }
  }, [isMobile]);

  const next = useCallback(() => {
    if (turning) return;
    setTurning(true);
    setTimeout(() => {
      setPage((p) => (p + 1) % PAGES.length);
      setTurning(false);
    }, 420);
  }, [turning]);

  const prev = useCallback(() => {
    if (turning) return;
    setTurning(true);
    setTimeout(() => {
      setPage((p) => (p - 1 + PAGES.length) % PAGES.length);
      setTurning(false);
    }, 420);
  }, [turning]);

  // Desktop keyboard
  useEffect(() => {
    if (isMobile || showCover) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobile, showCover, next, prev]);

  const current = PAGES[page];

  // Desktop start cover (full page)
  if (!isMobile && showCover) {
    return (
      <section aria-label="Skills">
        <h2 className="sec__title">Skills</h2>

        <div className={`start-wrap ${coverTurning ? "turn" : ""}`}>
          <button
            type="button"
            className="start-cover"
            onClick={() => {
              setCoverTurning(true);
              setTimeout(() => {
                setShowCover(false);
                setCoverTurning(false);
              }, 420);
            }}
            aria-label="Open skills book"
            title="Click to open"
          >
            <div className="start-cover-page">
              <div className="start-title">MY SKILLS</div>

              {/* Hand gesture hint */}
              <div className="start-hand" aria-hidden>
                <svg
                  className="start-hand__icon"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 11V6.5a1.5 1.5 0 0 1 3 0V11M11 11V5.5a1.5 1.5 0 1 1 3 0V11M14 11V7.5a1.5 1.5 0 1 1 3 0V12.5M17 12.5V11a1.5 1.5 0 1 1 3 0v4.75c0 2.071-1.679 3.75-3.75 3.75H11.5a4 4 0 0 1-3.873-2.93l-.9-3.37A1.5 1.5 0 0 1 8.18 11H17"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="start-hand__text">Click to open</span>
              </div>
            </div>
          </button>
        </div>

        <Styles />
      </section>
    );
  }

  // Mobile simple list
  if (isMobile) {
    return (
      <section aria-label="Skills">
        <h2 className="sec__title">Skills</h2>
        <div className="sb-mobile card">
          <div className="sb-m-title">{current.title}</div>
          <div className="sb-pills">
            {current.items.map((t) => (
              <span key={t} className="sb-pill">
                {t}
              </span>
            ))}
          </div>
          <div className="sb-pager">
            <button type="button" className="sb-nav" onClick={prev} aria-label="Previous">
              ‹
            </button>
            <div className="sb-page">
              {page + 1} / {PAGES.length}
            </div>
            <button type="button" className="sb-nav" onClick={next} aria-label="Next">
              ›
            </button>
          </div>
        </div>
        <Styles />
      </section>
    );
  }

  // Desktop book
  return (
    <section aria-label="Skills">
      <h2 className="sec__title">Skills</h2>

      <div className={`skillsbook ${turning ? "is-turning" : ""}`}>
        {/* Left page: cover on page 0; inner sheet afterwards */}
        <div className={`book-left ${page === 0 ? "is-cover" : "is-inner"}`}>
          {page === 0 ? (
            <div className="cover">
              <div className="cover-glow" />
              <div className="cover-title cover-small">MY SKILLS</div>
              <div className="cover-hint">Click page to flip</div>
            </div>
          ) : (
            <div className="inner-left">
              <div className="inner-seam" aria-hidden />
            </div>
          )}
        </div>

        {/* Right page */}
        <button
          type="button"
          className="book-right"
          onClick={next}
          aria-label="Next skills page"
          title="Click page to flip"
        >
          <div className="active-page">
            <h3 className="page-title">{current.title}</h3>
            <div className="chip-grid">
              {current.items.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="book-controls">
            <button
              type="button"
              className="nav-btn"
              onClick={(e) => (e.stopPropagation(), prev())}
              aria-label="Previous"
            >
              ‹
            </button>
            <div className="page-count">
              {page + 1} / {PAGES.length}
            </div>
            <button
              type="button"
              className="nav-btn"
              onClick={(e) => (e.stopPropagation(), next())}
              aria-label="Next"
            >
              ›
            </button>
          </div>

          {/* page-turn overlay */}
          <div className="page-turner to-left">
            <div className="active-page">
              <h3 className="page-title">{current.title}</h3>
              <div className="chip-grid">
                {current.items.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </button>
      </div>

      <Styles />
    </section>
  );
}

/* ---------- helpers ---------- */
function useIsMobile(bp = 820) {
  const [mobile, setMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(`(max-width:${bp}px)`).matches : false
  );
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(`(max-width:${bp}px)`);
    const handler = () => setMobile(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, [bp]);
  return mobile;
}

/* ---------- styles ---------- */
function Styles() {
  return (
    <style>{`
:root{
  --panel:#0f1320;
  --panel-2:#0c101a;
  --card:var(--panel);
  --border: rgba(124,153,255,.25);
  --chip-br: rgba(124,153,255,.28);
  --chip-bg: rgba(124,153,255,.10);
  --text:#e9eefc;
  --muted:#a9b1c7;
  --turn-duration:.42s;
}

.sec__title{ margin-bottom:12px; }

/* ---------- DESKTOP START COVER (full) ---------- */
.start-wrap{
  position: relative;
  display: grid;
  place-items: center;
  height: 460px;
  border-radius: 18px;
  border: 1px solid var(--border);
  background: linear-gradient(180deg, var(--panel), var(--panel-2));
  box-shadow: 0 10px 40px rgba(2,6,23,.6) inset, 0 40px 80px rgba(0,0,0,.25);
  overflow: hidden;
}
.start-cover{
  position: relative;
  width: min(520px, 92vw);
  height: 420px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: #226fa1;
  box-shadow: 0 10px 30px rgba(0,0,0,.35);
  cursor: pointer;
}
.start-cover-page{
  width:100%; height:100%;
  display:grid; place-items:center; position:relative;
}
.start-title{
  font-size: clamp(28px, 6vw, 56px);
  font-weight: 900;
  color: #ffb256;
  letter-spacing: 2px;
  text-shadow: 0 4px 12px rgba(0,0,0,.35);
}

/* Hand gesture hint */
.start-hand{
  position: absolute;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background: rgba(0,0,0,.28);
  border: 1px solid rgba(255,255,255,.18);
  color: #fff;
  box-shadow: 0 6px 24px rgba(0,0,0,.25);
}
.start-hand__icon{
  animation: tap 1.2s ease-in-out infinite;
  filter: drop-shadow(0 2px 8px rgba(0,0,0,.35));
}
.start-hand__text{
  font-weight: 600;
  opacity: .95;
}
@keyframes tap{
  0%   { transform: translateY(0) scale(1); opacity: .95; }
  50%  { transform: translateY(2px) scale(.98); opacity: .85; }
  100% { transform: translateY(0) scale(1); opacity: .95; }
}

.start-wrap.turn .start-cover{
  animation: startFlip var(--turn-duration) ease forwards;
  transform-origin: right center;
}
@keyframes startFlip{
  from{ transform: rotateY(0); }
  to{ transform: rotateY(-98deg); }
}

/* ---------- BOOK LAYOUT (desktop) ---------- */
.skillsbook{
  display:grid;
  grid-template-columns: 1fr 1.2fr;
  gap:18px;
  padding:16px;
  border-radius:18px;
  border:1px solid var(--border);
  background: linear-gradient(180deg, var(--panel), var(--panel-2));
  box-shadow: 0 10px 40px rgba(2,6,23,.6) inset, 0 40px 80px rgba(0,0,0,.25);
  position: relative;
}
.book-left{
  border:1px solid var(--border);
  border-radius:16px;
  overflow:hidden;
  min-height:420px;
  background:#0c111c;
  position: relative;
}
.book-left.is-cover{
  display:grid; place-items:center;
  background:
    radial-gradient(120% 130% at 0% 100%, rgba(27,96,152,.25), transparent 60%),
    radial-gradient(80% 120% at 100% 0%, rgba(14,78,121,.18), transparent 55%),
    #226fa1;
}
.cover{ position:relative; width:100%; height:100%; display:grid; place-items:center; }
.cover-glow{ position:absolute; inset:-10%; background: radial-gradient(50% 50% at 50% 60%, rgba(255,255,255,.16), transparent 60%); filter: blur(40px); }
.cover-title{ font-weight: 900; letter-spacing: 6px; color: #ffb256; text-shadow: 0 6px 18px rgba(0,0,0,.35); }
.cover-small{ font-size: clamp(28px, 5.4vw, 64px); }
.cover-hint{ position:absolute; left:18px; top:16px; color:#e7f3ff; opacity:.9; font-weight:600; }

.book-left.is-inner{ background: #e7f1fb0f; }
.inner-left{ width:100%; height:100%; position:relative; background:#ddecff0a; }
.inner-seam{ position:absolute; left:50%; top:0; bottom:0; width:1px; background: rgba(255,255,255,.12); }

.book-right{
  position: relative;
  border:1px solid var(--border);
  border-radius:16px;
  background:#0d1220;
  min-height:420px;
  text-align:left;
  cursor:pointer;
  overflow:hidden;
}
.active-page{ position:relative; padding: clamp(16px, 2.5vw, 26px); min-height: 420px; }
.page-title{ margin:0 0 18px; color:var(--text); font-weight:900; letter-spacing:.3px; font-size: clamp(20px, 2.6vw, 36px); }

.chip-grid{
  display:grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap:12px;
}
@media (min-width: 1200px){
  .chip-grid{ grid-template-columns: repeat(4, minmax(0,1fr)); }
}
.chip{
  color:var(--text);
  font-weight:600;
  padding:12px 14px;
  border-radius:999px;
  border:1px solid var(--chip-br);
  background: linear-gradient(180deg, rgba(123,131,255,.08), rgba(123,131,255,.03));
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}

.book-controls{
  position:absolute; right:14px; bottom:14px; display:flex; align-items:center; gap:10px;
  background: rgba(10,10,14,.45); border:1px solid var(--border); padding:8px 10px; border-radius:14px;
}
.nav-btn{
  width:44px; height:44px; border-radius:12px; border:1px solid var(--chip-br);
  background: var(--chip-bg); color:var(--text); font-size:24px; line-height:1; display:grid; place-items:center;
}
.page-count{ color:var(--muted); font-weight:600; min-width:70px; text-align:center; }

/* Flip overlay */
.page-turner{ position:absolute; inset:0; pointer-events:none; opacity:0; }
.skillsbook.is-turning .page-turner{ opacity:1; }
.page-turner .active-page{ background:#0d1220; }
.page-turner.to-left{ animation: turnToLeft var(--turn-duration) ease forwards; }
@keyframes turnToLeft{
  from{ transform-origin:right center; transform: rotateY(0deg) translateX(0); }
  to  { transform-origin:right center; transform: rotateY(-98deg) translateX(-6px); }
}

/* ---------- MOBILE ---------- */
.card{
  background: var(--panel);
  border:1px solid var(--border);
  border-radius:18px;
  padding:18px;
  position:relative;
  box-shadow: 0 14px 40px rgba(0,0,0,.35);
}
.sb-mobile{ padding-bottom:58px; }
.sb-m-title{ font-size:1.35rem; font-weight:900; margin-bottom:12px; }
.sb-pills{ display:flex; flex-wrap:wrap; gap:12px; }
.sb-pill{
  border:1px solid var(--chip-br); background: var(--chip-bg); color:var(--text);
  padding:10px 14px; border-radius:999px; font-size:.95rem; line-height:1; max-width:260px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}
.sb-pager{ position: static; margin-top:14px; display:flex; gap:10px; align-items:center; justify-content:center; background: transparent; border: 1px solid var(--border); padding: 8px 10px; border-radius: 14px; }
.sb-nav{ width:38px; height:38px; border-radius:12px; display:grid; place-items:center; background: var(--chip-bg); color:var(--text); border:1px solid var(--border); }
.sb-page{ color: var(--muted); min-width: 64px; text-align:center; }

@media (max-width: 820px){
  .skillsbook{ grid-template-columns: 1fr; }
  .book-left{ display:none; }
}
`}</style>
  );
}
