"use client";

import Reveal from "./Reveal";
import { useT } from "@/lib/LanguageContext";

const DEFAULT_FILES = [
  "01-hoy",
  "02-entreno-tanteo",
  "03-resumen-puntos",
  "05-grupo-en-vivo",
  "06-mi-equipo",
  "07-liga",
  "04-progreso",
  "13-manual-musculos",
  "15-campana-kronno",
  "16-en-casa",
  "17-comunidad-salas",
  "18-comunidad-ranking",
];

type ScreenshotsProps = {
  files?: string[];
  labels?: string[];
  caption?: string;
  columns?: 3 | 4 | 6;
};

export default function Screenshots({
  files = DEFAULT_FILES,
  labels,
  caption,
  columns = 6,
}: ScreenshotsProps) {
  const t = useT();
  const items = labels ?? t.shots.items;
  const gridCls = columns === 3 ? "shots shots-3" : columns === 4 ? "shots shots-4" : "shots";
  return (
    <>
      <div className={gridCls}>
        {files.map((f, i) => (
          <Reveal key={f} delay={i * 0.05}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/capturas/${f}.webp`} alt={items[i] ?? f} loading="lazy" />
              <figcaption>{items[i] ?? f}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="tool-note" style={{ textAlign: "center" }}>
        {caption ?? t.shots.caption}
      </p>
    </>
  );
}
