"use client";

import Link from "next/link";
import Header from "@/components/Header";
import PlayStoreSoon from "@/components/PlayStoreSoon";
import Screenshots from "@/components/Screenshots";
import NutricionDemo from "@/components/NutricionDemo";
import FeaturesGrid from "@/components/FeaturesGrid";
import Architecture from "@/components/Architecture";
import TechStack from "@/components/TechStack";
import { useLanguage, useT } from "@/lib/LanguageContext";

const NUTRICION_FILES = ["19-nutricion-hoy", "22-nutricion-plan", "20-nutricion-alimentos", "21-nutricion-kronno"];

const NUTRICION_TECHS = [
  "Flutter",
  "Dart",
  "SharedPreferences",
  "HTTP / REST",
  "Mifflin-St Jeor",
  "USDA FoodData Central",
  "INN / INCAP",
  "Google AdMob",
  "Node.js",
  "TypeScript",
  "Express",
  "JWT",
  "PostgreSQL",
];

export default function NutricionPage() {
  const t = useT();
  const n = t.nutricion;
  const { toggle } = useLanguage();

  return (
    <div className="nutricion-theme">
      <div className="wrap">
        <Header
          brandName="Relevo Nutrición"
          logoSrc="/logo-nutricion.png"
          badge={n.nav.badge}
          href="/nutricion/"
        />

        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon" src="/logo-nutricion.png" alt="Relevo Nutrición" />
          <h1>
            {n.hero.titleLine1}
            <br />
            <span className="accent">{n.hero.titleLine2}</span>
          </h1>
          <p className="lead">{n.hero.lead}</p>
          <div className="pill-row">
            {n.hero.pills.map((p) => (
              <span className="pill" key={p}>
                {p}
              </span>
            ))}
            <button
              className="pill"
              onClick={toggle}
              style={{ cursor: "pointer", font: "inherit" }}
              title="Switch language / Cambiar idioma"
            >
              {t.hero.langPill}
            </button>
          </div>
          <div className="hero-cta-row">
            <a
              className="download-btn"
              href="https://relevo-api.webtrader.trade/descargar?app=nutricion&de=presentacion"
              title={n.hero.downloadTitle}
            >
              {n.hero.downloadBtn}
              <span className="soon">{t.hero.downloadTag}</span>
            </a>
            <PlayStoreSoon />
            <a
              className="try-web-btn"
              href="https://webtrader.trade/relevo/nutricion/"
              target="_blank"
              rel="noopener"
            >
              {n.hero.webPageBtn}
            </a>
            <Link
              className="try-web-btn"
              href="/"
              style={{ borderColor: "rgba(255, 207, 31, 0.45)", color: "#ffcf1f" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-gym.png" alt="" width={18} height={18} style={{ borderRadius: 5 }} />
              {n.hero.gymBtn}
            </Link>
          </div>
        </section>

        <Screenshots
          files={NUTRICION_FILES}
          labels={n.shots.items}
          caption={n.shots.caption}
          columns={4}
        />

        <NutricionDemo />

        <FeaturesGrid data={n.features} />

        <Architecture data={n.arch} />

        <h2 className="section-title">{t.stack.title}</h2>
        <TechStack techs={NUTRICION_TECHS} />

        <section
          style={{
            marginTop: 28,
            padding: "16px 20px",
            borderRadius: 14,
            border: "1px solid rgba(255, 180, 67, 0.35)",
            background: "rgba(255, 180, 67, 0.06)",
            fontSize: 13.5,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.82)",
          }}
        >
          <strong style={{ color: "#ffb443", display: "block", marginBottom: 4 }}>
            Aviso informativo y fuentes públicas
          </strong>
          Los consejos, tips de pesaje y valores nutricionales mostrados en Relevo Nutrición son únicamente informativos y
          se basan en fuentes públicas internacionales (USDA FoodData Central / FSIS, OMS/WHO, FAO, FDA, INN/INCAP). No
          constituyen consejo médico, diagnóstico ni prescripción nutricional. Ante cualquier condición de salud, alergia
          o malestar, consulta a un médico o nutricionista certificado.
        </section>

        <footer>
          <span>{t.footer.credit}</span>
          <div className="footer-links">
            <Link href="/">{n.hero.gymBtn}</Link>
            <a href="https://www.linkedin.com/in/airan-bracamonte" target="_blank" rel="noopener">
              {t.footer.linkedin}
            </a>
            <a href="https://github.com/Bra117/Relevo-showcase#readme" target="_blank" rel="noopener">
              {t.footer.code}
            </a>
          </div>
          <small className="footer-copy">{t.footer.copyright}</small>
        </footer>
      </div>
    </div>
  );
}
