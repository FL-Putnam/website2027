"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export interface NavLinkData {
  label: string;
  href: string | null;
  newTab: boolean;
  description?: string | null;
  editable?: Record<string, string>;
}

export interface NavItemData extends NavLinkData {
  children: NavLinkData[];
}

function MenuLink({ link, className, onNavigate }: { link: NavLinkData; className?: string; onNavigate?: () => void }) {
  if (!link.href) return <span className={className}>{link.label}</span>;
  const external = /^(https?:|mailto:|tel:)/.test(link.href);
  const props = link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return external || link.newTab ? (
    <a href={link.href} className={className} {...props} onClick={onNavigate}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className} onClick={onNavigate}>
      {link.label}
    </Link>
  );
}

/**
 * Main navigation: one level of dropdowns (disclosure pattern: a button toggles
 * each submenu; Escape closes it) and a mobile menu toggle. Without JavaScript
 * the top-level links still work.
 */
export default function NavMenu({
  items,
  login,
  labels,
  navLabel,
}: {
  items: NavItemData[];
  login: NavLinkData | null;
  labels: { menu: string; close: string };
  navLabel: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const id = useId();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    function onClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const close = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  return (
    <nav ref={navRef} className="site-nav" aria-label={navLabel}>
      <button
        type="button"
        className="site-nav__toggle"
        aria-expanded={mobileOpen}
        aria-controls={`${id}-menu`}
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? labels.close : labels.menu}
      </button>
      <div id={`${id}-menu`} className={`site-nav__menu ${mobileOpen ? "is-open" : ""}`}>
        <ul className="site-nav__list" role="list">
          {items.map((item, i) => (
            <li key={i} className="site-nav__item" {...item.editable}>
              {item.children.length > 0 ? (
                <>
                  <div className="site-nav__parent">
                    {item.href && <MenuLink link={item} className="site-nav__link" onNavigate={close} />}
                    <button
                      type="button"
                      className="site-nav__expand"
                      aria-expanded={open === i}
                      aria-controls={`${id}-sub-${i}`}
                      onClick={() => setOpen(open === i ? null : i)}
                    >
                      {item.href ? <span className="visually-hidden">{item.label}</span> : item.label}
                      <span aria-hidden="true" className="site-nav__chevron" />
                    </button>
                  </div>
                  <ul id={`${id}-sub-${i}`} className="site-nav__sub" role="list" hidden={open !== i}>
                    {item.children.map((child, j) => (
                      <li key={j} {...child.editable}>
                        <MenuLink link={child} className="site-nav__sublink" onNavigate={close} />
                        {child.description && <span className="site-nav__desc">{child.description}</span>}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <MenuLink link={item} className="site-nav__link" onNavigate={close} />
              )}
            </li>
          ))}
          {login && (
            <li className="site-nav__item site-nav__item--login" {...login.editable}>
              <MenuLink link={login} className="button button--login" onNavigate={close} />
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
