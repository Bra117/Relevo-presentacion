"use client";

import Reveal from "./Reveal";
import { useT } from "@/lib/LanguageContext";

type ArchBlock = { title: string; desc: string; points: string[] };

export default function Architecture({
  data,
}: {
  data?: { title: string; sub: string; blocks: ArchBlock[] };
}) {
  const t = useT();
  const arch = data ?? t.arch;
  return (
    <>
      <h2 className="section-title">{arch.title}</h2>
      <p className="section-sub">{arch.sub}</p>
      <div className="arch">
        {arch.blocks.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.05}>
            <div className="feat">
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
              <ul>
                {b.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
