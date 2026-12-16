"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { FEEDBACKS } from "@/lib/feedbacks";
import { homeCopy, partners, talkPhotos, type HomeLocale } from "./copy";
import "./home.css";

const PREF_KEY = "hv-simple";
const BANNER_KEY = "hv-banner";
const AGENT_URL = "https://agente.paulaallemand.com/";
const LINKEDIN = "https://www.linkedin.com/in/paulaallemand/";
const GITHUB = "https://github.com/paulaallemand";

type SceneKey = "hero" | "work" | "path" | "talk" | "fb" | "end";
const SCENES: SceneKey[] = ["hero", "work", "path", "talk", "fb", "end"];

const CLIPS: Record<SceneKey, string> = {
  hero: "/media/hero-scrub.mp4",
  work: "/media/work-scrub.mp4",
  path: "/media/path-scrub.mp4",
  talk: "/media/talk-scrub.mp4",
  fb: "/media/fb-scrub.mp4",
  end: "/media/end-scrub.mp4",
};

const LOOP_CLIPS: Record<SceneKey, string> = {
  hero: "/media/hero-loop.mp4",
  work: "/media/work-loop.mp4",
  path: "/media/path-loop.mp4",
  talk: "/media/talk-loop.mp4",
  fb: "/media/fb-loop.mp4",
  end: "/media/end-loop.mp4",
};
const LOOP_CLIPS_WEBM: Record<SceneKey, string> = {
  hero: "/media/hero-loop.webm",
  work: "/media/work-loop.webm",
  path: "/media/path-loop.webm",
  talk: "/media/talk-loop.webm",
  fb: "/media/fb-loop.webm",
  end: "/media/end-loop.webm",
};

const STILLS: Record<SceneKey, string> = {
  hero: "/media/still-hero.webp",
  work: "/media/still-work.webp",
  path: "/media/still-path.webp",
  talk: "/media/still-talk.webp",
  fb: "/media/still-fb.webp",
  end: "/media/still-end.webp",
};

// Símbolos geométricos e etiquetas mudam por seção (regra de 28/10/26).
// Ritmo de leitura: cerca de 265 ms por palavra (cerca de 225 palavras por minuto).
const WORD_MS = 265;
const FB_DWELL_MS = 10000;
// Dwell fixo por cena para vídeos maiores que o padrão palavra×tempo.
const SCENE_DWELL_MS: Partial<Record<SceneKey, number>> = { hero: 24000, work: 18000 };
// Cenas cujo clipe toca em velocidade natural e segura o último quadro (as demais esticam o clipe no tempo da tela).
const REALTIME: Partial<Record<SceneKey, boolean>> = { fb: true, end: true };

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

const CHIPS: Record<SceneKey, [string, string]> = {
  hero: ["{ }", "</>"],
  work: ["ls -la", "src/"],
  path: ["git log", "--oneline"],
  talk: ["fn()", "=>"],
  fb: ["ok?", "ao vivo"],
  end: ["fim", "ok"],
};

// ─── Stories (mobile) ───────────────────────────────────────────────────────
// Cada cena tem 2 slides: vídeo fullscreen → slide de texto com identidade visual.
// Total: 12 slides (SCENES.length × 2).

type StoriesProps = { locale: HomeLocale; simple: boolean };

type Slide = { scene: SceneKey; type: "video" | "text" };
type GameSym = { id: number; x: number; bot: number; text: string; dur: number; popping: boolean };

const SLIDES: Slide[] = SCENES.flatMap((s) => [
  { scene: s, type: "video" },
  { scene: s, type: "text" },
]);
const TOTAL_SLIDES = SLIDES.length;

function useStoryGestures({
  simple,
  onTapLeft,
  onTapRight,
  onHoldStart,
  onHoldEnd,
  onSwipeLeft,
  onSwipeRight,
  onSwipeDown,
}: {
  simple: boolean;
  onTapLeft: () => void;
  onTapRight: () => void;
  onHoldStart: () => void;
  onHoldEnd: () => void;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onSwipeDown: () => void;
}) {
  const start = useRef<{ x: number; y: number; time: number } | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdActive = useRef(false);
  const didMove = useRef(false);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    start.current = { x: t.clientX, y: t.clientY, time: Date.now() };
    holdActive.current = false;
    didMove.current = false;
    if (!simple) {
      holdTimer.current = setTimeout(() => {
        if (!didMove.current) {
          holdActive.current = true;
          onHoldStart();
        }
      }, 500);
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!start.current) return;
    const dx = e.touches[0].clientX - start.current.x;
    const dy = e.touches[0].clientY - start.current.y;
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      didMove.current = true;
      if (holdTimer.current) { clearTimeout(holdTimer.current); holdTimer.current = null; }
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!start.current) return;
    if (holdTimer.current) { clearTimeout(holdTimer.current); holdTimer.current = null; }

    if (holdActive.current) {
      holdActive.current = false;
      onHoldEnd();
      start.current = null;
      return;
    }

    const t = e.changedTouches[0];
    const dx = t.clientX - start.current.x;
    const dy = t.clientY - start.current.y;
    const dt = Date.now() - start.current.time;
    start.current = null;

    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (absDx > 40 && absDx > absDy) {
      dx < 0 ? onSwipeLeft() : onSwipeRight();
      return;
    }
    if (!simple && dy > 60 && absDy > absDx) {
      onSwipeDown();
      return;
    }
    if (dt < 200 && absDx < 10 && absDy < 10) {
      if (!simple) {
        t.clientX < window.innerWidth / 2 ? onTapLeft() : onTapRight();
      } else {
        onTapRight();
      }
    }
  };

  return { onTouchStart, onTouchMove, onTouchEnd };
}

function StoriesView({ locale, simple }: StoriesProps) {
  const t = homeCopy[locale];
  const [cur, setCur] = useState(0);
  const [videoReady, setVideoReady] = useState<Partial<Record<SceneKey, boolean>>>({});
  const videoRefs = useRef<Partial<Record<SceneKey, HTMLVideoElement | null>>>({});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timerStartRef = useRef<number | null>(null);
  const timerRemainingRef = useRef<number>(5000);
  const [gameSyms, setGameSyms] = useState<GameSym[]>([]);
  const symIdRef = useRef(0);
  const symIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [fbShown, setFbShown] = useState(0);
  const fbMsgsRef = useRef<HTMLUListElement | null>(null);

  // Deck de cards (Palestras)
  const [deck, setDeck] = useState(0);
  const [dx, setDx] = useState(0);
  const deckDrag = useRef<{ x: number } | null>(null);
  const deckMoved = useRef(false);
  const n = talkPhotos.length;
  const stepDeck = (dir: number) => setDeck((i) => (i + dir + n) % n);
  const onDeckDown = (e: PointerEvent<HTMLDivElement>) => {
    if (simple || (e.target as HTMLElement).closest("a")) return;
    deckDrag.current = { x: e.clientX };
    deckMoved.current = false;
  };
  const onDeckMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!deckDrag.current) return;
    const delta = e.clientX - deckDrag.current.x;
    if (Math.abs(delta) > 6) deckMoved.current = true;
    setDx(delta);
  };
  const onDeckUp = () => {
    if (!deckDrag.current) return;
    deckDrag.current = null;
    if (dx < -60) stepDeck(1);
    else if (dx > 60) stepDeck(-1);
    setDx(0);
  };
  const onDeckClick = (e: MouseEvent<HTMLDivElement>) => {
    if (simple || (e.target as HTMLElement).closest("a")) return;
    if (deckMoved.current) { deckMoved.current = false; return; }
    stepDeck(1);
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Esconde o header e footer do site enquanto stories está ativo
    const header = document.querySelector(".header") as HTMLElement | null;
    const footer = document.querySelector("footer") as HTMLElement | null;
    if (header) header.style.visibility = "hidden";
    if (footer) footer.style.visibility = "hidden";
    return () => {
      document.body.style.overflow = prev;
      if (header) header.style.visibility = "";
      if (footer) footer.style.visibility = "";
    };
  }, []);

  const goTo = (n: number) => setCur(Math.max(0, Math.min(TOTAL_SLIDES - 1, n)));

  const slide = SLIDES[cur];
  const isCurrentVideoLoading = slide.type === "video" && !videoReady[slide.scene];
  // Garante mínimo de 1.5s de exibição do game, mesmo em conexões rápidas
  const [gameVisible, setGameVisible] = useState(false);
  useEffect(() => {
    if (slide.type !== "video") { setGameVisible(false); return; }
    setGameVisible(true);
    const t = setTimeout(() => setGameVisible(false), 1500);
    return () => clearTimeout(t);
  }, [cur]);

  // Pré-carrega o vídeo da próxima cena de vídeo para reduzir espera.
  useEffect(() => {
    if (simple) return;
    // Encontra a próxima cena de tipo "video" após o slide atual
    for (let i = cur + 1; i < SLIDES.length; i++) {
      if (SLIDES[i].type === "video") {
        const nextScene = SLIDES[i].scene;
        const v = videoRefs.current[nextScene];
        if (v && v.preload === "none") {
          v.preload = "metadata";
          v.load();
        }
        break;
      }
    }
  }, [cur, simple]);

  // Vídeo: toca o da cena ativa, pausa os outros.
  // Slide de texto: não avança sozinho — só por toque.
  // Slide de vídeo: avança ao terminar (onEnded), ou após fallback de 8s caso metadata não carregue.
  useEffect(() => {
    SCENES.forEach((s) => {
      const v = videoRefs.current[s];
      if (!v) return;
      if (slide.scene === s && slide.type === "video") {
        v.currentTime = 0;
        // iOS Safari exige load() antes de play() quando preload="none"
        if (v.readyState < 2) v.load();
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRemainingRef.current = 5000;
    if (slide.type === "video") {
      // Timer fixo de 5s para todos os vídeos — garante ritmo uniforme independente da duração do clip
      timerStartRef.current = Date.now();
      timerRef.current = setTimeout(() => goTo(cur + 1), 5000);
    } else {
      timerStartRef.current = null;
    }
    // Slide de texto: sem timer — usuário controla o ritmo
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [cur]);

  const pauseTimer = () => {
    if (timerRef.current && timerStartRef.current !== null) {
      const elapsed = Date.now() - timerStartRef.current;
      timerRemainingRef.current = Math.max(0, timerRemainingRef.current - elapsed);
      clearTimeout(timerRef.current);
      timerRef.current = null;
      timerStartRef.current = null;
    }
  };

  const resumeTimer = () => {
    if (slide.type === "video" && timerRef.current === null && timerRemainingRef.current > 0) {
      timerStartRef.current = Date.now();
      timerRef.current = setTimeout(() => goTo(cur + 1), timerRemainingRef.current);
    }
  };

  const gestures = useStoryGestures({
    simple,
    onTapLeft: () => goTo(cur - 1),
    onTapRight: () => goTo(cur + 1),
    onHoldStart: pauseTimer,
    onHoldEnd: resumeTimer,
    onSwipeLeft: () => goTo(cur + 1),
    onSwipeRight: () => goTo(cur - 1),
    onSwipeDown: () => { /* estrutura pronta para dismiss futuro */ },
  });

  // Game de simbolos: spawnea por 1.5s ou enquanto video carrega
  useEffect(() => {
    if ((!isCurrentVideoLoading && !gameVisible) || simple) {
      setGameSyms([]);
      if (symIntervalRef.current) { clearInterval(symIntervalRef.current); symIntervalRef.current = null; }
      return;
    }
    const CODE_SYMS = ['{}', '<>', '//', '=>', '[];', 'fn()', '&&', '**'];
    const spawnSym = () => {
      setGameSyms((prev) => {
        if (prev.filter((s) => !s.popping).length >= 6) return prev;
        return [...prev, {
          id: ++symIdRef.current,
          x: 15 + Math.random() * 65,
          bot: 90 + Math.random() * 100,
          text: CODE_SYMS[Math.floor(Math.random() * CODE_SYMS.length)],
          dur: 2.5 + Math.random() * 1.5,
          popping: false,
        }];
      });
    };
    for (let i = 0; i < 4; i++) setTimeout(spawnSym, i * 350);
    symIntervalRef.current = setInterval(spawnSym, 1400);
    return () => { if (symIntervalRef.current) { clearInterval(symIntervalRef.current); symIntervalRef.current = null; } };
  }, [isCurrentVideoLoading, gameVisible, simple]);

  const popSym = (id: number) => {
    setGameSyms((prev) => prev.map((s) => s.id === id ? { ...s, popping: true } : s));
    setTimeout(() => setGameSyms((prev) => prev.filter((s) => s.id !== id)), 300);
  };
  const removeSym = (id: number) => setGameSyms((prev) => prev.filter((s) => s.id !== id));

  // Feedbacks: anima mensagens quando o slide de texto de fb está ativo
  const isFbTextSlide = slide.scene === "fb" && slide.type === "text";
  useEffect(() => {
    if (!isFbTextSlide) { setFbShown(0); return; }
    if (simple) { setFbShown(FEEDBACKS.length); return; }
    if (fbShown >= FEEDBACKS.length) return;
    const words = FEEDBACKS[fbShown].text.split(/\s+/).length;
    const delay = fbShown === 0 ? 400 : Math.min(800, Math.max(350, words * 65));
    const id = window.setTimeout(() => setFbShown((n) => n + 1), delay);
    return () => window.clearTimeout(id);
  }, [isFbTextSlide, fbShown, simple]);

  useEffect(() => {
    const el = fbMsgsRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [fbShown]);


  // Conteúdo dos slides de texto — identidade visual off-white
  const textSlide: Record<SceneKey, React.ReactNode> = {
    hero: (
      <div className="hv-st-card hv-st-card-hero">
        <span className="hv-st-eyebrow">{t.hero.role}</span>
        <h1 className="hv-st-card-h1">{t.hero.title}</h1>
        <p className="hv-st-card-name">{t.hero.name}</p>
        <div className="hv-st-card-ctas">
          <a href="#trabalho" className="hv-st-card-btn hv-st-card-btn-red">{t.hero.contact}</a>
          <a href="/docs/Paula-Allemand-Resume.pdf" className="hv-st-card-btn" target="_blank" rel="noopener noreferrer">{t.cv}</a>
        </div>
        <span className="hv-st-deco hv-st-deco-circle" aria-hidden="true" />
        <span className="hv-st-deco hv-st-deco-block" aria-hidden="true" />
      </div>
    ),
    work: (
      <div className="hv-st-card">
        <span className="hv-st-eyebrow">{ t.nav.work }</span>
        <h2 className="hv-st-card-h2">{t.work.title}</h2>
        <ul className="hv-st-card-list">
          {t.work.items.map((item) => (
            <li key={item.name}>
              <span className="hv-st-card-folder" aria-hidden="true" />
              {item.name}
            </li>
          ))}
        </ul>
        <span className="hv-st-deco hv-st-deco-circle" aria-hidden="true" />
      </div>
    ),
    path: (
      <div className="hv-st-card">
        <span className="hv-st-eyebrow">{t.nav.path}</span>
        <h2 className="hv-st-card-h2">{t.path.title}</h2>
        <ol className="hv-st-traj-list">
          {t.path.stations.map((s, i) => {
            const isLast = i === t.path.stations.length - 1;
            const extras = "extras" in s ? s.extras : null;
            return (
              <li key={s.name}>
                <div className={`hv-st-traj-item${isLast ? " is-current" : ""}`}>
                  <span className="hv-st-traj-year">{s.year}</span>
                  {s.logo ? (
                    <span className="hv-st-traj-logo" aria-hidden="true">
                      <img src={s.logo} alt="" />
                    </span>
                  ) : (
                    <span className="hv-st-traj-logo hv-st-traj-logo-text" aria-hidden="true">
                      {s.name.slice(0, 3)}
                    </span>
                  )}
                  <span className="hv-st-traj-name">{s.name}</span>
                </div>
                {extras && extras.map((ex) => (
                  <div key={ex.name} className="hv-st-traj-item hv-st-traj-item-extra">
                    <span className="hv-st-traj-year" aria-hidden="true" />
                    <span className="hv-st-traj-logo" aria-hidden="true">
                      <img src={ex.logo} alt="" />
                    </span>
                    <span className="hv-st-traj-name">{ex.name}</span>
                  </div>
                ))}
              </li>
            );
          })}
        </ol>
        <span className="hv-st-deco hv-st-deco-block" aria-hidden="true" />
      </div>
    ),
    talk: (
      <div className="hv-st-card hv-st-card-talk">
        <span className="hv-st-eyebrow">{t.nav.talks}</span>
        <h2 className="hv-st-card-h2">{t.talks.title}</h2>
        <div className="hv-st-card-stats">
          {t.talks.stats.map((s) => (
            <div key={s.label} className="hv-st-card-stat">
              <span className="hv-st-card-stat-n">{s.value}</span>
              <span className="hv-st-card-stat-l">{s.label}</span>
            </div>
          ))}
        </div>
        <div
          className={`hv-deck hv-st-deck${dx !== 0 ? " is-dragging" : ""}`}
          onPointerDown={onDeckDown}
          onPointerMove={onDeckMove}
          onPointerUp={onDeckUp}
          onPointerCancel={onDeckUp}
          onClick={onDeckClick}
        >
          {talkPhotos.map((photo, i) => {
            const d = (i - deck + n) % n;
            const front = d === 0;
            const visible = d <= 3;
            const style: CSSProperties = visible
              ? {
                  transform: `translate(${d * 10 + (front ? dx : 0)}px, ${-d * 6}px) rotate(${d * 2.5 + (front ? dx / 30 : 0)}deg)`,
                  zIndex: 10 - d,
                  opacity: 1,
                }
              : { transform: "translate(0px, 30px) scale(0.92)", zIndex: 0, opacity: 0 };
            return (
              <figure
                key={photo.src}
                className={`hv-card${front ? " is-front" : ""}`}
                style={style}
                aria-hidden={front ? undefined : true}
              >
                <div className="hv-card-inner">
                  <div className="hv-card-face hv-card-front">
                    <span className="hv-card-no">{String(i + 1).padStart(2, "0")}</span>
                    <strong className="hv-card-title">{photo.title}</strong>
                    <span className="hv-card-hint">{t.talks.hint}</span>
                  </div>
                  <div className="hv-card-face hv-card-back">
                    <img src={photo.src} alt={front ? photo.title : ""} loading="lazy" draggable={false} />
                    <figcaption className="hv-card-cap">
                      <strong>{photo.title}</strong>
                      <span>{photo.desc}</span>
                      {"href" in photo && photo.href && front && (
                        <a href={photo.href} target="_blank" rel="noopener">{t.talks.link}</a>
                      )}
                    </figcaption>
                  </div>
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    ),
    fb: (
      <div className="hv-st-card hv-st-card-fb">
        <span className="hv-st-eyebrow">{t.feedbacks.title}</span>
        <div className="hv-st-chat">
          <div className="hv-st-chat-header">
            <span className="hv-st-chat-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="hv-st-chat-title">{t.feedbacks.window}</span>
            <span className="hv-st-chat-live">{t.feedbacks.live}</span>
          </div>
          <ul ref={fbMsgsRef} className="hv-st-chat-msgs">
            {FEEDBACKS.slice(0, fbShown).map((f, i) => (
              <li key={i} className="hv-st-chat-msg">
                <span className={`hv-st-chat-av hv-st-chat-av-${i % 3 === 0 ? "b" : i % 3 === 1 ? "r" : "g"}`}>{f.name[0]}</span>
                <div className="hv-st-chat-content">
                  <p className="hv-st-chat-meta"><strong>{f.name}</strong> <time>{f.time}</time></p>
                  <span className="hv-st-chat-bubble">{f.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
    end: (
      <div className="hv-st-card hv-st-card-end">
        <h2 className="hv-st-card-h2 hv-st-card-h2-end">{t.end.title}</h2>
        <div className="hv-st-card-ctas">
          <a href={AGENT_URL} className="hv-st-card-btn hv-st-card-btn-red" target="_blank" rel="noopener noreferrer">{t.end.contact}</a>
          <a href={LINKEDIN} className="hv-st-card-btn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={GITHUB} className="hv-st-card-btn" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <span className="hv-st-deco hv-st-deco-circle hv-st-deco-lg" aria-hidden="true" />
      </div>
    ),
  };

  return (
    <div
      className="hv-stories"
      onTouchStart={gestures.onTouchStart}
      onTouchMove={gestures.onTouchMove}
      onTouchEnd={gestures.onTouchEnd}
      aria-label="Portfólio — deslize para navegar"
    >
      {/* barra de progresso: 12 segmentos — shimmer quando video ainda carrega */}
      <div className="hv-st-progress" aria-hidden="true">
        {SLIDES.map((sl, i) => {
          const isActive = i === cur;
          const isVideoLoading = isActive && sl.type === "video" && !videoReady[sl.scene];
          return (
            <button
              key={i}
              className={`hv-st-seg${i < cur ? " done" : isActive ? " active" : ""}${isVideoLoading ? " loading" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          );
        })}
      </div>

      {/* nav */}
      <div className={`hv-st-nav${slide.type === "text" ? " hv-st-nav-dark" : ""}`} aria-hidden="true">
        <span className="hv-st-nav-txt">{locale === "pt-BR" ? "PT | EN" : "EN | PT"}</span>
        <span className="hv-st-nav-txt">Menu</span>
      </div>

      {/* poster estático — garante imagem mesmo quando vídeo não carrega no mobile */}
      <img
        className={`hv-st-poster${slide.type === "video" ? " active" : ""}`}
        src={STILLS[slide.scene]}
        alt=""
        aria-hidden="true"
        fetchPriority={slide.scene === "hero" ? "high" : "auto"}
      />

      {/* vídeos (sempre montados, apenas o ativo visível) */}
      {!simple && SCENES.map((s, i) => (
        <video
          key={s}
          ref={(el) => { videoRefs.current[s] = el; }}
          className={`hv-st-video${slide.scene === s && slide.type === "video" ? " active" : ""}`}
          muted
          playsInline
          autoPlay={i === 0}
          preload={i === 0 ? "auto" : "none"}
          onCanPlay={() => setVideoReady((prev) => ({ ...prev, [s]: true }))}
          onEnded={(e) => {
            // Loop manual — mais confiavel que o atributo loop no iOS Safari
            const v = e.currentTarget;
            v.currentTime = 0;
            v.play().catch(() => {});
          }}
          aria-hidden="true"
        >
          <source src={LOOP_CLIPS_WEBM[s]} type="video/webm" />
          <source src={LOOP_CLIPS[s]} type="video/mp4" />
        </video>
      ))}
      {slide.type === "video" && (
        <div className="hv-st-scrim" aria-hidden="true" />
      )}
      {slide.type === "video" && !isCurrentVideoLoading && (
        <>
          {/* chips de identidade visual — apenas quando video ja carregou */}
          <span className="hv-st-chip hv-st-chip-1" aria-hidden="true">{CHIPS[slide.scene][0]}</span>
          <span className="hv-st-chip hv-st-chip-2" aria-hidden="true">{CHIPS[slide.scene][1]}</span>
        </>
      )}
      {/* game de simbolos durante o carregamento do video (mínimo 1.5s) */}
      {(isCurrentVideoLoading || gameVisible) && !simple && (
        <div className="hv-st-game" aria-hidden="true">
          {gameSyms.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`hv-st-sym${s.popping ? " popping" : ""}`}
              style={{ left: `${s.x}%`, bottom: `${s.bot}px`, animationDuration: `${s.dur}s` }}
              onClick={(e) => { e.stopPropagation(); if (!s.popping) popSym(s.id); }}
              onAnimationEnd={() => { if (!s.popping) removeSym(s.id); }}
              tabIndex={-1}
            >
              {s.text}
            </button>
          ))}
        </div>
      )}

      {/* slide de texto — z-index acima dos tap zones; setas nas bordas para navegação */}
      {slide.type === "text" && (
        <div className="hv-st-text-slide">
          <button
            className="hv-st-nav-btn hv-st-nav-btn-prev"
            onClick={() => goTo(cur - 1)}
            aria-label="Anterior"
            disabled={cur === 0}
          >‹</button>
          <button
            className="hv-st-nav-btn hv-st-nav-btn-next"
            onClick={() => goTo(cur + 1)}
            aria-label="Próximo"
            disabled={cur === TOTAL_SLIDES - 1}
          >›</button>
          {textSlide[slide.scene]}
        </div>
      )}

      {/* tap zones — apenas em slides de vídeo na versão acessível (versão completa usa o hook de gestos) */}
      {slide.type === "video" && simple && (
        <>
          <button className="hv-st-tap hv-st-tap-prev" onClick={() => goTo(cur - 1)} aria-label="Anterior" disabled={cur === 0} />
          <button className="hv-st-tap hv-st-tap-next" onClick={() => goTo(cur + 1)} aria-label="Próximo" disabled={cur === TOTAL_SLIDES - 1} />
        </>
      )}
    </div>
  );
}

function initials(name: string) {
  const parts = name.replace(/[()]/g, "").trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}

// Título estático (a animação por palavra foi cancelada em 29/10/26).
function Title({ as: Tag, className, text }: { as: "h1" | "h2"; className: string; text: string }) {
  return <Tag className={className}>{text}</Tag>;
}

type FrameProps = {
  scene: SceneKey;
  simple: boolean;
  onVideo: (scene: SceneKey, el: HTMLVideoElement | null) => void;
  active: number;
  clock: string;
};

// Moldura vertical de câmera. Decorativa: aria-hidden.
function Frame({ scene, simple, onVideo, active, clock }: FrameProps) {
  const [loaded, setLoaded] = useState(false);
  const [tcSecs, setTcSecs] = useState(0);
  const canPlayRef = useRef(false);
  const minTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    // Reinicia ao trocar de cena
    setLoaded(false);
    canPlayRef.current = false;
    minTimerRef.current = setTimeout(() => {
      minTimerRef.current = null;
      if (canPlayRef.current) setLoaded(true);
    }, 1500);
    return () => { if (minTimerRef.current) clearTimeout(minTimerRef.current); };
  }, [scene]);
  useEffect(() => {
    if (loaded) return;
    const id = setInterval(() => setTcSecs((s) => (s + 1) % 60), 1000);
    return () => clearInterval(id);
  }, [loaded]);
  return (
    <div className="hv-frame-col" aria-hidden="true">
      <div className={`hv-stage hv-sym-${scene}`}>
        <span className="hv-block" />
        <span className="hv-shape" />
        <div className="hv-frame">
          {simple ? (
            <img className="hv-still" src={STILLS[scene]} alt="" fetchPriority={scene === "hero" ? "high" : "auto"} />
          ) : (
            <>
              <img className="hv-still hv-still-bg" src={STILLS[scene]} alt="" fetchPriority={scene === "hero" ? "high" : "auto"} />
              <video
                ref={(el) => onVideo(scene, el)}
                className={`hv-video${loaded ? "" : " hv-video-loading"}`}
                src={CLIPS[scene]}
                muted
                playsInline
                preload={scene === "hero" ? "auto" : "none"}
                tabIndex={-1}
                onCanPlay={() => {
                  canPlayRef.current = true;
                  // Só marca como carregado após mínimo de 1.5s (ver useEffect de scene)
                  if (!minTimerRef.current) setLoaded(true);
                }}
                onLoadedMetadata={() => window.dispatchEvent(new Event("scroll"))}
              />
              {!loaded && (
                <div className="hv-vhs-overlay" aria-hidden="true">
                  <div className="hv-vhs-scanlines" />
                  <div className="hv-vhs-noise" />
                  <div className="hv-vhs-track hv-vhs-track-1" />
                  <div className="hv-vhs-track hv-vhs-track-2" />
                  <div className="hv-vhs-tc-row">
                    <span>00:00:</span>
                    <em>{String(tcSecs).padStart(2, "0")}</em>
                    <span>:00</span>
                  </div>
                </div>
              )}
            </>
          )}
          <span className={`hv-rec${loaded ? "" : " hv-rec-loading"}`}>REC</span>
          {!simple && SCENES.indexOf(scene) === active && <span className="hv-clock">{clock}</span>}
          <span className="hv-c hv-c-tl" />
          <span className="hv-c hv-c-tr" />
          <span className="hv-c hv-c-bl" />
          <span className="hv-c hv-c-br" />
        </div>
        <span className="hv-chip hv-chip-1">{CHIPS[scene][0]}</span>
        <span className="hv-chip hv-chip-2">{CHIPS[scene][1]}</span>
      </div>
    </div>
  );
}

export default function HomeExperience({ locale }: { locale: HomeLocale }) {
  const t = homeCopy[locale];
  const [ready, setReady] = useState(false);
  const [simple, setSimple] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFolder, setOpenFolder] = useState<number | null>(0);
  const [deck, setDeck] = useState(0);
  const [fbStarted, setFbStarted] = useState(false);
  const [shown, setShown] = useState(0);
  const [dx, setDx] = useState(0);
  const drag = useRef<{ x: number } | null>(null);
  const movedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [clockText, setClockText] = useState("00:00 / 00:04");
  const activeRef = useRef(0);
  const elapsedRef = useRef(0);
  const holdRef = useRef(0);
  const dwellRef = useRef<Partial<Record<SceneKey, number>>>({});
  const lastSeekRef = useRef<Partial<Record<SceneKey, number>>>({});
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const hold = (delta: number) => {
    holdRef.current = Math.max(0, holdRef.current + delta);
  };

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const videos = useRef<Partial<Record<SceneKey, HTMLVideoElement | null>>>({});
  const scenes = useRef<Partial<Record<SceneKey, HTMLElement | null>>>({});

  const setScene = (key: SceneKey) => (el: HTMLElement | null) => {
    scenes.current[key] = el;
  };
  const onVideo = (key: SceneKey, el: HTMLVideoElement | null) => {
    videos.current[key] = el;
  };

  // Preferências: localStorage (com try/catch) e sinais do sistema.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(PREF_KEY);
    } catch {
      stored = null;
    }
    const onMobile = window.matchMedia("(max-width: 1023px)").matches;
    let on = false;
    if (stored === "1") on = true;
    else if (stored === "0") on = false;
    else
      on =
        // No mobile, prefers-reduced-motion não ativa automático (iOS ativa por padrão).
        // Usuário escolhe pelo banner. Contrast e forced-colors ativam em qualquer tela.
        (!onMobile && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
        window.matchMedia("(prefers-contrast: more)").matches ||
        window.matchMedia("(forced-colors: active)").matches;
    setSimple(on);

    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(BANNER_KEY) === "closed";
    } catch {
      dismissed = false;
    }
    setBannerOpen(!dismissed);
    setReady(true);
  }, []);

  const chooseSimple = (value: boolean) => {
    setSimple(value);
    try {
      window.localStorage.setItem(PREF_KEY, value ? "1" : "0");
    } catch {
      /* armazenamento indisponível: segue sem lembrar */
    }
  };

  const dismissBanner = () => {
    setBannerOpen(false);
    try {
      window.sessionStorage.setItem(BANNER_KEY, "closed");
    } catch {
      /* ignora */
    }
  };

  // Scroll-snap só na versão completa.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("hv-snap", !simple);
    return () => root.classList.remove("hv-snap");
  }, [simple]);

  // Vídeos sob demanda (hv-preload): a tela atual e a próxima carregam; as demais esperam.
  useEffect(() => {
    if (simple) return;
    [active, active + 1].forEach((idx) => {
      const v = videos.current[SCENES[idx]];
      if (v && v.preload !== "auto") {
        v.preload = "auto";
        if (v.readyState === 0) v.load();
      }
    });
  }, [active, simple]);

  // Tempo de leitura por tela: palavras x ritmo de leitura, entre 4 e 12 s. Chat tem tempo fixo.
  useEffect(() => {
    if (!ready) return;
    const map: Partial<Record<SceneKey, number>> = {};
    for (const key of SCENES) {
      const el = scenes.current[key];
      if (!el) continue;
      if (key === "fb") {
        map[key] = FB_DWELL_MS;
        continue;
      }
      const words = (el.textContent ?? "").trim().split(/\s+/).filter(Boolean).length;
      const wordDwell = Math.min(12000, Math.max(4000, words * WORD_MS));
      map[key] = SCENE_DWELL_MS[key] ?? wordDwell;
    }
    dwellRef.current = map;
  }, [ready]);

  // Tela ativa: a última cena cujo topo já passou da metade da tela.
  useEffect(() => {
    if (simple) return;
    const findActive = () => {
      const y = window.scrollY + window.innerHeight * 0.5;
      let idx = 0;
      SCENES.forEach((key, i) => {
        const el = scenes.current[key];
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) idx = i;
      });
      return idx;
    };
    const onScroll = () => {
      const idx = findActive();
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        elapsedRef.current = 0;
        setActive(idx);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [simple]);

  // Relógio da tela: o movimento acontece sozinho no tempo de leitura, pausa com o mouse sobre um elemento.
  useEffect(() => {
    if (simple) return;
    let raf = 0;
    let last = performance.now();
    let lastClock = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (holdRef.current === 0) elapsedRef.current += dt;
      const i = activeRef.current;
      const dwell = dwellRef.current[SCENES[i]] ?? 6000;
      const p = Math.min(1, elapsedRef.current / dwell);
      SCENES.forEach((key, idx) => {
        const el = scenes.current[key];
        if (el) el.style.setProperty("--p", (idx < i ? 1 : idx > i ? 0 : p).toFixed(3));
        const video = videos.current[key];
        if (!video || !video.duration || !isFinite(video.duration)) return;
        const end = Math.max(0, video.duration - 0.05);
        const target = idx === i ? (REALTIME[key] ? Math.min(elapsedRef.current / 1000, end) : p * end) : idx < i ? end : 0;
        const diff = Math.abs(video.currentTime - target);
        const sinceLast = now - (lastSeekRef.current[key] ?? 0);
        if (diff > 1 / 24 && sinceLast > 40) {
          if (typeof (video as HTMLVideoElement & { fastSeek?: (t: number) => void }).fastSeek === "function") {
            (video as HTMLVideoElement & { fastSeek: (t: number) => void }).fastSeek(target);
          } else {
            video.currentTime = target;
          }
          lastSeekRef.current[key] = now;
        }
      });
      if (now - lastClock > 250) {
        lastClock = now;
        setClockText(`${fmt(elapsedRef.current)} / ${fmt(dwell)}`);
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [simple]);

  // A rolagem usa o scroll-snap nativo (html.hv-snap): cada roda, toque ou seta leva à próxima tela.

  // Baralho: troca só por clique, arraste ou botões (sem ciclo automático).

  // Chat de feedbacks: entra quando a seção aparece; cada mensagem segue o tempo de leitura dela.
  useEffect(() => {
    const el = scenes.current.fb;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFbStarted(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);

  useEffect(() => {
    if (simple || !fbStarted || shown >= FEEDBACKS.length) return;
    const words = FEEDBACKS[shown].text.split(/\s+/).length;
    const delay = shown === 0 ? 300 : Math.min(700, Math.max(300, words * 60));
    const id = window.setTimeout(() => setShown((n) => n + 1), delay);
    return () => window.clearTimeout(id);
  }, [simple, fbStarted, shown]);

  useEffect(() => {
    const el = chatBodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown]);

  // Menu: foco preso, Esc fecha, bloqueia rolagem da página.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    menuCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  };

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== "Tab" || !menuRef.current) return;
    const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a[href], button"));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const navLinks = [
    { href: "#trabalho", label: t.nav.work },
    { href: "#trajetoria", label: t.nav.path },
    { href: "#palestras", label: t.nav.talks },
    { href: "#feedbacks", label: t.nav.feedbacks },
    { href: "#contato", label: t.nav.contact },
  ];

  const step = (dir: number) => setDeck((i) => (i + dir + n) % n);

  const onDeckDown = (e: PointerEvent<HTMLDivElement>) => {
    if (simple || (e.target as HTMLElement).closest("a")) return;
    drag.current = { x: e.clientX };
    movedRef.current = false;
  };
  const onDeckMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const delta = e.clientX - drag.current.x;
    if (Math.abs(delta) > 6) movedRef.current = true;
    setDx(delta);
  };
  const onDeckUp = () => {
    if (!drag.current) return;
    drag.current = null;
    if (dx < -60) step(1);
    else if (dx > 60) step(-1);
    setDx(0);
  };
  const onDeckClick = (e: MouseEvent<HTMLDivElement>) => {
    if (simple || (e.target as HTMLElement).closest("a")) return;
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    step(1);
  };

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const rootClass = ["hv", simple ? "is-simple" : "is-full", ready ? "is-ready" : ""].join(" ");
  const n = talkPhotos.length;

  if (ready && isMobile) {
    return <StoriesView locale={locale} simple={simple} />;
  }

  return (
    <div className={rootClass} lang={locale}>
      <a className="hv-skip" href="#conteudo">
        {t.skip}
      </a>

      {ready && bannerOpen && !simple && (
        <section className="hv-a11y" aria-label={t.simple}>
          <p>{t.a11y.text}</p>
          <div>
            <button type="button" className="hv-btn hv-btn-red" onClick={() => { chooseSimple(true); dismissBanner(); }}>
              {t.a11y.yes}
            </button>
            <button type="button" className="hv-btn" onClick={dismissBanner}>
              {t.a11y.no}
            </button>
          </div>
        </section>
      )}

      <header className="hv-header">
        <a className="hv-logo" href={`/${locale === "pt-BR" ? "" : "en"}`}>
          Paula<span>.</span>Allemand
        </a>
        <div className="hv-actions">
          <nav className="hv-lang" aria-label={locale === "pt-BR" ? "Idioma" : "Language"}>
            <a href="/pt-BR" hrefLang="pt-BR" lang="pt-BR" aria-current={locale === "pt-BR" ? "true" : undefined}>
              PT
            </a>
            <span aria-hidden="true">|</span>
            <a href="/en" hrefLang="en" lang="en" aria-current={locale === "en" ? "true" : undefined}>
              EN
            </a>
          </nav>
          <button
            type="button"
            className="hv-btn"
            aria-pressed={simple}
            onClick={() => chooseSimple(!simple)}
            title={simple ? t.simpleOn : t.simple}
          >
            <span className="hv-dot" aria-hidden="true" />
            <span className="hv-btn-label">{t.simple}</span>
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            className="hv-btn"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            {t.menu}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div ref={menuRef} className="hv-menu" role="dialog" aria-modal="true" aria-label={t.menuTitle} onKeyDown={onMenuKey}>
          <div className="hv-menu-top">
            <button ref={menuCloseRef} type="button" className="hv-btn hv-menu-close" onClick={closeMenu}>
              {t.close}
            </button>
          </div>
          <nav aria-label={t.menuTitle}>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      <main id="conteudo" className="hv-main">
        {/* 1. Hero */}
        <section id="topo" className="hv-scene" ref={setScene("hero")}>
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h1" className="hv-h1" text={t.hero.title} />
              <p className="hv-name">{t.hero.name}</p>
              <p className="hv-role">{t.hero.role}</p>
              <div className="hv-ctas">
                <a className="hv-btn hv-btn-red" href={LINKEDIN} target="_blank" rel="noopener">
                  {t.hero.contact}
                </a>
                <a className="hv-btn" href={AGENT_URL} target="_blank" rel="noopener">
                  {t.hero.learn}
                </a>
              </div>
            </div>
            <Frame scene="hero" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>

        {/* 2. Trabalho: pastas-acordeão */}
        <section id="trabalho" className="hv-scene" ref={setScene("work")}>
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h2" className="hv-h2" text={t.work.title} />
              <ul className="hv-folders" onPointerEnter={() => hold(1)} onPointerLeave={() => hold(-1)}>
                {t.work.items.map((item, i) => {
                  const open = openFolder === i;
                  const panelId = `hv-folder-${i}`;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        className="hv-folder-btn"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenFolder(open ? null : i)}
                      >
                        <span className="hv-folder-ico" aria-hidden="true" />
                        {item.name}
                        <span className="hv-folder-sign" aria-hidden="true">+</span>
                      </button>
                      <div id={panelId} className="hv-folder-panel" hidden={!open}>
                        <ul>
                          {item.subs.map((sub, si) => {
                            const subHref = "subHrefs" in item ? ((item.subHrefs as unknown) as (string | null)[])[si] : null;
                            return (
                              <li key={sub}>
                                {subHref ? <a href={subHref}>{sub}</a> : sub}
                              </li>
                            );
                          })}
                        </ul>
                        {"href" in item && item.href && (
                          <p>
                            <a href={item.href}>
                              {t.work.open} {item.name.toLowerCase()}
                            </a>
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Frame scene="work" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>

        {/* 3. Trajetória: lista editorial */}
        <section id="trajetoria" className="hv-scene" ref={setScene("path")}>
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h2" className="hv-h2" text={t.path.title} />
              <ol className="hv-traj-list">
                {t.path.stations.map((station, i) => {
                  const isLast = i === t.path.stations.length - 1;
                  return (
                    <li key={station.name} className={`hv-traj-item${isLast ? " is-current" : ""}`}>
                      <span className="hv-traj-year">{station.year}</span>
                      {station.logo ? (
                        <span className="hv-traj-logo" aria-hidden="true">
                          <img src={station.logo} alt="" />
                        </span>
                      ) : (
                        <span className="hv-traj-logo hv-traj-logo-text" aria-hidden="true">
                          {station.name.slice(0, 3)}
                        </span>
                      )}
                      <span className="hv-traj-name">{station.name}</span>
                      {"note" in station && station.note && (
                        <span className="hv-traj-note">{station.note}</span>
                      )}
                    </li>
                  );
                })}
              </ol>
              <p className="hv-partners-label">{t.path.partners}</p>
              <ul className="hv-partner-row">
                {partners.map((p) => (
                  <li key={p.name}>
                    <img src={p.logo} alt={p.name} loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
            <Frame scene="path" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>

        {/* 4. Palestras: baralho de cartões (versão completa: arrastar ou clicar; acessível: botões) */}
        <section id="palestras" className="hv-scene" ref={setScene("talk")}>
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h2" className="hv-h2" text={t.talks.title} />
              <div className="hv-stats">
                {t.talks.stats.map((s) => (
                  <div key={s.label}>
                    <p className="hv-stat-n">{s.value}</p>
                    <p className="hv-stat-l">{s.label}</p>
                  </div>
                ))}
              </div>
              <div
                className={`hv-deck${dx !== 0 ? " is-dragging" : ""}`}
                onPointerDown={onDeckDown}
                onPointerEnter={() => hold(1)}
                onPointerLeave={() => hold(-1)}
                onPointerMove={onDeckMove}
                onPointerUp={onDeckUp}
                onPointerCancel={onDeckUp}
                onClick={onDeckClick}
              >
                {talkPhotos.map((photo, i) => {
                  const d = (i - deck + n) % n;
                  const front = d === 0;
                  const visible = d <= 3;
                  const style: CSSProperties = visible
                    ? {
                        transform: `translate(${d * 14 + (front ? dx : 0)}px, ${-d * 8}px) rotate(${d * 3 + (front ? dx / 25 : 0)}deg)`,
                        zIndex: 10 - d,
                        opacity: 1,
                      }
                    : { transform: "translate(0px, 40px) scale(0.92)", zIndex: 0, opacity: 0 };
                  return (
                    <figure
                      key={photo.src}
                      className={`hv-card${front ? " is-front" : ""}`}
                      style={style}
                      aria-hidden={front ? undefined : true}
                    >
                      <div className="hv-card-inner">
                        <div className="hv-card-face hv-card-front">
                          <span className="hv-card-no">{String(i + 1).padStart(2, "0")}</span>
                          <strong className="hv-card-title">{photo.title}</strong>
                          <span className="hv-card-hint">{t.talks.hint}</span>
                        </div>
                        <div className="hv-card-face hv-card-back">
                          <img src={photo.src} alt={front ? photo.title : ""} loading="lazy" draggable={false} />
                          <figcaption className="hv-card-cap">
                            <strong>{photo.title}</strong>
                            <span>{photo.desc}</span>
                            {"href" in photo && photo.href && front && (
                              <a href={photo.href} target="_blank" rel="noopener">
                                {t.talks.link}
                              </a>
                            )}
                          </figcaption>
                        </div>
                      </div>
                    </figure>
                  );
                })}
              </div>
              {simple && (
                <div className="hv-deck-ctrl">
                  <button type="button" className="hv-btn" onClick={() => step(-1)}>
                    {t.talks.prev}
                  </button>
                  <span aria-live="polite">
                    {t.talks.counter} {deck + 1}/{n}
                  </span>
                  <button type="button" className="hv-btn" onClick={() => step(1)}>
                    {t.talks.next}
                  </button>
                </div>
              )}
            </div>
            <Frame scene="talk" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>

        {/* 5. Feedbacks: chat */}
        <section id="feedbacks" className="hv-scene" ref={setScene("fb")}>
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h2" className="hv-h2" text={t.feedbacks.title} />
              <div
                className="hv-chat"
                role="log"
                aria-label={t.feedbacks.window}
                aria-live="off"
                onPointerEnter={() => hold(1)}
                onPointerLeave={() => hold(-1)}
              >
                <div className="hv-chat-bar">
                  <span className="hv-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{t.feedbacks.window}</span>
                  <span className="hv-live">{t.feedbacks.live}</span>
                </div>
                <div ref={chatBodyRef} className="hv-chat-body" tabIndex={0}>
                  {FEEDBACKS.slice(0, simple ? FEEDBACKS.length : shown).map((f, i) => (
                    <div className="hv-msg" key={`${f.name}-${i}`}>
                      <span className={`hv-av hv-av-${i % 3}`} aria-hidden="true">
                        {initials(f.name)}
                      </span>
                      <div>
                        <p className="hv-msg-head">
                          <strong>{f.name}</strong> <time>{f.time}</time>
                        </p>
                        <p>{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Frame scene="fb" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>

        {/* 6. Fim */}
        <section
          id="contato"
          className="hv-scene"
          ref={setScene("end")}
          onPointerMove={(e) => {
            if (simple) return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
            e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
          }}
        >
          <div className="hv-screen">
            <div className="hv-copy">
              <Title as="h2" className="hv-h2" text={t.end.title} />
              <div className="hv-ctas">
                <a className="hv-btn hv-btn-red" href={LINKEDIN} target="_blank" rel="noopener">
                  {t.end.contact}
                </a>
              </div>
              <ul className="hv-social">
                <li>
                  <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
                    <img src="/img/social_icons/linkedin.svg" alt="" />
                  </a>
                </li>
                <li>
                  <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
                    <img src="/img/social_icons/github.svg" alt="" />
                  </a>
                </li>
              </ul>
            </div>
            <Frame scene="end" simple={simple} onVideo={onVideo} active={active} clock={clockText} />
          </div>
        </section>
      </main>

      <a className="hv-tab" href={AGENT_URL} target="_blank" rel="noopener">
        <span className="hv-tab-label">{t.hero.tab.label}</span>
        <span className="hv-tab-panel">
          <span className="hv-tab-eyebrow">{t.hero.tab.eyebrow}</span>
          <span className="hv-tab-heading">{t.hero.tab.heading}</span>
          <span className="hv-tab-cta">{t.hero.tab.cta}</span>
        </span>
      </a>

      <a className="hv-btn hv-btn-red hv-cv" href="/docs/Paula-Allemand-Resume.pdf" download>
        {t.cv}
      </a>
    </div>
  );
}
