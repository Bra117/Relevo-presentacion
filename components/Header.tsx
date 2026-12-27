"use client";

import Link from "next/link";
import { useT } from "@/lib/LanguageContext";

type HeaderProps = {
  brandName?: string;
  logoSrc?: string;
  badge?: string;
  href?: string;
};

export default function Header({
  brandName = "Relevo Gym",
  logoSrc = "/logo-gym.png",
  badge,
  href = "/",
}: HeaderProps) {
  const t = useT();
  return (
    <header className="nav">
      <Link className="brand" href={href} style={{ textDecoration: "none" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt={brandName} />
        {brandName}
      </Link>
      <span className="badge">{badge ?? t.nav.badge}</span>
    </header>
  );
}
