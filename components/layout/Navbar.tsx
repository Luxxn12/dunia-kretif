"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { SocialLink } from "@/components/ui/SocialLink";
import { navigation, site } from "@/config/site";
import { socials } from "@/src/config/socials";
import styles from "./Navbar.module.css";

const mainNavigation = [...navigation, { label: "Galeri Konten", href: "#cerita" }];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY > 12);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav aria-label="Navigasi utama" className={styles.inner}>
        <a href="#beranda" className={styles.logo} onClick={() => setOpen(false)}>
          <Image
            src="/image/logo.png"
            alt={site.name}
            width={60}
            height={60}
            className="size-[3.75rem] object-contain"
          />
        </a>
        <button
          ref={menuButton}
          type="button"
          className={styles.toggle}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-utama"
        >
          {open ? <X aria-hidden="true" size={23} /> : <Menu aria-hidden="true" size={23} />}
        </button>
        <div id="menu-utama" className={styles.menu} data-open={open}>
          <ul className={styles.links}>
            {mainNavigation.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className={styles.link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className={styles.socials} aria-label="Media sosial">
            {socials.map((social) => (
              <li key={social.platform}>
                <SocialLink
                  {...social}
                  className={styles.link}
                  unavailableClassName={styles.unavailable}
                  onClick={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
