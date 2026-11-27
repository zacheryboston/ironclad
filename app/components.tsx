"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header({ current }: { current?: "about" | "services" | "contact" }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="Ironclad Protective Services home">
      <Image src="/ironclad-logo.png" alt="Ironclad Protective Services" width={368} height={129} priority />
    </Link>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    <nav className={open ? "nav open" : "nav"}>
      <Link className={current === "services" ? "active" : ""} href="/#services">Services</Link>
      <Link className={current === "about" ? "active" : ""} href="/about">About</Link>
      <Link className={current === "contact" ? "active" : ""} href="/contact">Contact</Link>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-inner">
      <div><Image src="/ironclad-logo.png" alt="Ironclad Protective Services" width={245} height={86} /><p>Proactive security solutions for the people, places, and moments that matter most.</p></div>
      <div><span className="eyebrow">Explore</span><Link href="/">Home</Link><a href="/#services">Services</a><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
      <div><span className="eyebrow">Connect</span><Link href="/contact">Send us a message</Link><a href="tel:8473374902">847-337-4902</a><span>Nashville, Tennessee</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Ironclad Protective Services</span><span>Veteran-owned · Nashville, TN</span></div>
  </footer>;
}
