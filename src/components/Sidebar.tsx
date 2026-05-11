"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
};

const mainNav: NavItem[] = [
  {
    label: "Keşfet",
    href: "/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M3 12l9-9 9 9M5 10v10h14V10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Akış",
    href: "/akis",
    badge: "Yeni",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M4 6h16M4 12h16M4 18h10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Modeller",
    href: "/models",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M12 3l8 4.5v9L12 21 4 16.5v-9L12 3z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M4 7.5L12 12l8-4.5M12 12v9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Playground",
    href: "/playground",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M5 4h14v6H5zM5 14h6v6H5zM15 14h4v6h-4z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Workflows",
    href: "/workflows",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M8 7l3 9M16 7l-3 9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Fiyatlandırma",
    href: "/pricing",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M3 12l9 9 9-9-9-9-9 9z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 12h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Belgeler",
    href: "/docs",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M6 3h9l4 4v14H6z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M14 3v5h5M9 13h6M9 17h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const secondaryNav: NavItem[] = [
  {
    label: "Kurumsal",
    href: "/enterprise",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M3 21V8l9-5 9 5v13M9 21v-6h6v6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Araştırma",
    href: "/research",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M20 20l-4.5-4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Blog",
    href: "/blog",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <path
          d="M4 5h16v14H4z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 9h8M8 13h8M8 17h5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={[
        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        active
          ? "bg-white/[0.06] text-white"
          : "text-zinc-400 hover:text-white hover:bg-white/[0.04]",
      ].join(" ")}
    >
      <span
        className={
          active
            ? "text-violet-300"
            : "text-zinc-500 group-hover:text-zinc-200"
        }
      >
        {item.icon}
      </span>
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge && (
        <span className="rounded-full bg-gradient-to-r from-violet-500/20 to-pink-500/20 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-violet-200 ring-1 ring-inset ring-violet-400/30">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 h-14 px-4 flex items-center justify-between bg-background/80 backdrop-blur border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="text-sm font-semibold tracking-tight">api.ai</span>
        </Link>
        <button
          aria-label="Menüyü aç"
          onClick={() => setOpen((v) => !v)}
          className="size-9 grid place-items-center rounded-md border border-white/10 text-zinc-300"
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-5">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={[
          "fixed top-0 left-0 z-30 h-screen w-64 shrink-0 border-r border-white/5 bg-[#0b0b0d]",
          "flex flex-col",
          "transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          "pt-14 md:pt-0",
        ].join(" ")}
      >
        <div className="hidden md:flex h-16 items-center gap-2 px-5 border-b border-white/5">
          <Logo />
          <span className="text-base font-semibold tracking-tight">
            api<span className="text-violet-400">.</span>ai
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto slim-scroll px-3 py-4 space-y-6">
          <div className="space-y-1">
            {mainNav.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                active={isActive(item.href)}
              />
            ))}
          </div>

          <div>
            <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Şirket
            </div>
            <div className="space-y-1">
              {secondaryNav.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isActive(item.href)}
                />
              ))}
            </div>
          </div>
        </nav>

        <div className="px-3 pb-4 pt-2 border-t border-white/5 space-y-2">
          <Link
            href="/login"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.04]"
          >
            Oturum aç
          </Link>
          <Link
            href="/signup"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-black hover:bg-zinc-200"
          >
            Ücretsiz başla
          </Link>
        </div>
      </aside>

      {/* Backdrop on mobile */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-20 bg-black/60"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}
    </>
  );
}

function Logo() {
  return (
    <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 shadow-lg shadow-violet-500/20">
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-white">
        <path
          d="M5 18L12 4l7 14M8 14h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
