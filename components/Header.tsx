"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { site, waLink } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Home", "/"],
    ["Products", "/products"],
    ["Our Farm", "/our-farm"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="logo-wrap">
          <Image src={site.brand.logo} alt="CountryPickin" width={190} height={95} className="logo" priority />
        </Link>

        <nav className="nav-links">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>

        <a className="btn btn-sm nav-cta" target="_blank" rel="noreferrer"
          href={waLink("Hi CountryPickin! I would like to place an order. Please share today's availability.")}>
          <MessageCircle size={17}/> Order
        </a>

        <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X/> : <Menu/>}
        </button>
      </div>

      {open && (
        <nav className="mobile-links">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <a target="_blank" rel="noreferrer" href={waLink("Hi CountryPickin! I would like to place an order.")}>
            Order on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
