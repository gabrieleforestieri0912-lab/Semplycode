/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, User, LogOut, Settings, BarChart3, Code2, Bookmark } from "lucide-react";
import { useSupabaseSession } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/context/LanguageContext";

const itDict = {
  features: "Funzionalità",
  howItWorks: "Come funziona",
  pricing: "Prezzi",
  faq: "FAQ",
  login: "Accedi",
  getStarted: "Inizia gratis",
  chat: "Chat AI",
  dashboard: "Dashboard",
  settings: "Impostazioni",
  logout: "Esci",
  drawer: "Il mio cassetto",
  userFallback: "Utente",
  menuLabel: "Apri o chiudi il menu",
  accountLabel: "Menu account",
} as const;

const enDict: Record<keyof typeof itDict, string> = {
  features: "Features",
  howItWorks: "How it works",
  pricing: "Pricing",
  faq: "FAQ",
  login: "Log in",
  getStarted: "Start free",
  chat: "Chat AI",
  dashboard: "Dashboard",
  settings: "Settings",
  logout: "Log out",
  drawer: "My drawer",
  userFallback: "User",
  menuLabel: "Open or close the menu",
  accountLabel: "Account menu",
};

const Navbar = () => {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { user: sessionUser } = useSupabaseSession();
  const { language } = useLanguage();
  const t = language === "en" ? enDict : itDict;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) {
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isProfileOpen) return;
    const handleClickOutside = (event: Event) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isProfileOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLogout = async () => {
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
    const supabase = createClient();
    await supabase.auth.signOut();
    // Ricaricamento completo voluto: azzera lo stato della sessione in memoria.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/login";
  };

  const navLinks = [
    { href: "/#come-funziona", label: t.howItWorks },
    { href: "/#funzionalita", label: t.features },
    { href: "/#prezzi", label: t.pricing },
    { href: "/#faq", label: t.faq },
  ];

  const avatarUrl: string | undefined = sessionUser?.user_metadata?.avatar_url || sessionUser?.user_metadata?.picture;
  const displayName: string = sessionUser?.user_metadata?.full_name || sessionUser?.user_metadata?.name || t.userFallback;

  const navLinkClass =
    "px-3 py-2 rounded-lg text-sm font-medium text-ink-2 hover:text-ink hover:bg-raised transition-colors";
  const primaryBtnClass =
    "inline-flex items-center justify-center h-9 px-4 rounded-lg whitespace-nowrap text-sm font-medium bg-brand text-on-brand hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]";
  // Senza display: ogni uso decide se è visibile (es. "hidden sm:inline-flex").
  const quietBtnClass =
    "items-center gap-1.5 h-9 px-3 whitespace-nowrap rounded-lg text-sm font-medium text-ink-2 hover:text-ink hover:bg-raised transition-colors";
  const menuItemClass =
    "w-full flex items-center gap-3 h-10 px-3 rounded-lg text-sm text-ink-2 hover:text-ink hover:bg-raised transition-colors";
  const mobileLinkClass =
    "flex items-center gap-3 h-12 px-4 rounded-lg text-base font-medium text-ink hover:bg-raised transition-colors";

  return (
    <nav className="fixed inset-x-0 top-0 z-100 h-16 bg-page border-b border-rule">
      <div className="mx-auto flex h-full w-full max-w-7xl 2xl:max-w-screen-2xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg">
          <img src="/semplycode.png" alt="" className="h-8 w-8 rounded-lg" />
          <span className="text-[17px] font-semibold tracking-tight text-ink">semplycode</span>
        </Link>

        {/* Link (desktop) */}
        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Account e menu */}
        <div className="flex items-center gap-2">
          {sessionUser ? (
            <>
              <Link href="/dashboard" className={`hidden sm:inline-flex ${quietBtnClass}`}>
                <BarChart3 size={16} strokeWidth={1.5} />
                {t.dashboard}
              </Link>
              <Link href="/chat" className={primaryBtnClass}>
                {t.chat}
              </Link>

              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((v) => !v)}
                  aria-expanded={isProfileOpen}
                  aria-haspopup="menu"
                  aria-label={t.accountLabel}
                  className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-rule bg-raised hover:border-rule-strong transition-colors"
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-4 w-4 text-muted" strokeWidth={1.5} />
                  )}
                </button>

                {isProfileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-rule bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.08)] z-95"
                  >
                    <div className="border-b border-rule px-4 py-3">
                      <p className="truncate text-sm font-medium text-ink">{displayName}</p>
                      <p className="truncate text-xs text-muted">{sessionUser.email}</p>
                    </div>
                    <div className="p-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        className={menuItemClass}
                        onClick={() => {
                          setIsProfileOpen(false);
                          router.push("/notes");
                        }}
                      >
                        <Bookmark size={16} strokeWidth={1.5} className="text-muted" />
                        {t.drawer}
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className={menuItemClass}
                        onClick={() => {
                          setIsProfileOpen(false);
                          router.push("/settings");
                        }}
                      >
                        <Settings size={16} strokeWidth={1.5} className="text-muted" />
                        {t.settings}
                      </button>
                      <div className="my-1 h-px bg-rule" />
                      <button type="button" role="menuitem" className={menuItemClass} onClick={handleLogout}>
                        <LogOut size={16} strokeWidth={1.5} className="text-muted" />
                        {t.logout}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className={`hidden sm:inline-flex ${quietBtnClass}`}>
                {t.login}
              </Link>
              <Link href="/register" className={primaryBtnClass}>
                {t.getStarted}
              </Link>
            </>
          )}

          {/* Menu sotto i 1200 px */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="xl:hidden flex h-9 w-9 items-center justify-center rounded-lg text-ink-2 hover:text-ink hover:bg-raised transition-colors"
            aria-label={t.menuLabel}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile: pannello sotto la barra */}
      {isMobileMenuOpen && (
        <>
          <div
            className="xl:hidden fixed inset-0 top-16 bg-black/30 z-80"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="xl:hidden absolute inset-x-0 top-16 z-85 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-rule bg-page">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>
                  {link.label}
                </Link>
              ))}

              <div className="my-2 h-px bg-rule" />

              {sessionUser ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>
                    <BarChart3 size={18} strokeWidth={1.5} className="text-muted" />
                    {t.dashboard}
                  </Link>
                  <Link href="/chat" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>
                    <Code2 size={18} strokeWidth={1.5} className="text-muted" />
                    {t.chat}
                  </Link>
                  <Link href="/notes" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>
                    <Bookmark size={18} strokeWidth={1.5} className="text-muted" />
                    {t.drawer}
                  </Link>
                  <Link href="/settings" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>
                    <Settings size={18} strokeWidth={1.5} className="text-muted" />
                    {t.settings}
                  </Link>
                  <button type="button" onClick={handleLogout} className={`${mobileLinkClass} text-left`}>
                    <LogOut size={18} strokeWidth={1.5} className="text-muted" />
                    {t.logout}
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-11 items-center justify-center rounded-lg border border-rule text-sm font-medium text-ink hover:bg-raised transition-colors"
                  >
                    {t.login}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-11 items-center justify-center rounded-lg bg-brand text-sm font-medium text-on-brand hover:opacity-90 transition-opacity"
                  >
                    {t.getStarted}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
