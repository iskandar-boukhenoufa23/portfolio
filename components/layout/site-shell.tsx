"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "/about"],
    ["Projects", "/projects"],
    ["Contact", "/contact"],
  ];
  return (
    <header className="site-nav">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">IB</span>
        <span>
          iskandar<span className="brand-dot">.</span>
        </span>
      </Link>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={
              pathname === href ||
              (href === "/projects" && pathname.startsWith("/projects/"))
                ? "active"
                : ""
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        {siteConfig.githubProfiles.map((profile) => (
          <a
            key={profile.url}
            href={profile.url}
            target="_blank"
            rel="noreferrer"
          >
            {profile.label} <ArrowUpRight size={14} />
          </a>
        ))}
      </nav>
      <button
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Iskandar Boukhenoufa</span>
      <span>
        Built with curiosity &amp; care <i className="footer-wave" />
      </span>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
