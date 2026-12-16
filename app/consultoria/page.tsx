"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import "./consultoria.css";

const PREF_KEY = "hv-simple";

export default function ConsultoriaPage() {
  const [simple, setSimple] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PREF_KEY);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSimple(stored === "1" || motion);
  }, []);

  function toggleSimple() {
    const next = !simple;
    setSimple(next);
    try { localStorage.setItem(PREF_KEY, next ? "1" : "0"); } catch {}
  }

  return (
    <div className={`cv-root${simple ? " cv-simple" : ""}`}>
      {/* topbar */}
      <div className="cv-topbar">
        <Link href="/" className="cv-topbar-back">
          ← Paula Allemand
        </Link>
        <div className="cv-topbar-right">
          <div className="cv-topbar-lang">
            <a href="/consultoria" className="active">PT</a>
            <span>|</span>
            <a href="/en/consultoria">EN</a>
          </div>
          <button
            className="cv-a11y-btn"
            onClick={toggleSimple}
            aria-pressed={simple}
          >
            {simple ? "Versão completa" : "Versão acessível"}
          </button>
        </div>
      </div>

      {/* tela 1 — hero */}
      <section className="cv-section cv-hero" aria-label="Consultoria de automação e IA">
        <div className="cv-hero-left">
          <div>
            <p className="cv-eyebrow">Consultoria</p>
            <h1 className="cv-h1">
              Menos tarefa<br />
              manual,<br />
              mais <span className="red">tempo.</span>
            </h1>
            <p className="cv-tagline">Automação e IA no dia a dia.</p>
            <p className="cv-for-who">Para profissionais não técnicos.</p>
          </div>
          <div>
            <a href="#contato" className="cv-cta">Fale comigo →</a>
            <p className="cv-cta-note">Atendimento por videochamada</p>
          </div>
        </div>
        <div className="cv-hero-right" aria-hidden="true">
          <div className="cv-frame">
            <div className="cv-frame-corner tl" />
            <div className="cv-frame-corner tr" />
            <div className="cv-frame-corner bl" />
            <div className="cv-frame-corner br" />
            {/* foto da Paula — a ser adicionada */}
          </div>
        </div>
      </section>

      {/* tela 2 — resultado */}
      <section className="cv-section cv-result" aria-label="O que muda">
        <div className="cv-result-left">
          <p className="cv-eyebrow">O que muda</p>
          <div className="cv-num" aria-hidden="true">3×</div>
          <p className="cv-num-label">
            mais rápido nas tarefas<br />
            que você faz toda semana
          </p>
        </div>
        <div className="cv-result-right">
          <h2 className="cv-result-title">
            As ferramentas certas<br />
            para o seu trabalho.
          </h2>
          <p className="cv-result-body">
            Sem precisar entender tecnologia. Sem precisar instalar nada sozinha. Uma sessão por vez.
          </p>
        </div>
      </section>

      {/* tela 3 — feedbacks (placeholders até receber os reais) */}
      <section className="cv-section cv-proof" aria-label="Feedbacks">
        <div className="cv-proof-cell">
          <p className="cv-proof-eyebrow">Feedbacks</p>
          <blockquote className="cv-quote">
            {/* depoimento real a ser adicionado */}
            &ldquo;[depoimento real de cliente da consultoria]&rdquo;
          </blockquote>
          <p className="cv-quote-name">— Nome, cargo</p>
        </div>
        <div className="cv-proof-cell">
          <p className="cv-proof-eyebrow">&nbsp;</p>
          <blockquote className="cv-quote">
            {/* segundo depoimento */}
            &ldquo;[segundo depoimento real]&rdquo;
          </blockquote>
          <p className="cv-quote-name">— Nome, cargo</p>
        </div>
      </section>

      {/* tela 4 — CTA final */}
      <section className="cv-section cv-final" id="contato" aria-label="Contato">
        <div className="cv-final-left">
          <h2 className="cv-final-title">
            Pronta para<br />
            <span className="red">começar?</span>
          </h2>
        </div>
        <div className="cv-final-right">
          <a
            href="https://www.linkedin.com/in/paulaallemand/"
            target="_blank"
            rel="noopener noreferrer"
            className="cv-cta cv-cta-final"
          >
            Fale comigo →
          </a>
          <p className="cv-cta-note">Videochamada · resposta em até 48h</p>
        </div>
      </section>
    </div>
  );
}
