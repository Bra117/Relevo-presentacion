"use client";

import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { useT } from "@/lib/LanguageContext";

type Feature = { icon: string; title: string; desc: string };

export default function FeaturesGrid({
  data,
}: {
  data?: { title: string; sub: string; items: Feature[] };
}) {
  const t = useT();
  const features = data ?? t.features;
  return (
    <>
      <h2 className="section-title">{features.title}</h2>
      <p className="section-sub">{features.sub}</p>
      <div className="grid">
        {features.items.map((f) => (
          <Reveal key={f.title}>
            <TiltCard className="feat" maxTilt={6} lift={-2}>
              <div className="icn">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </>
  );
}
