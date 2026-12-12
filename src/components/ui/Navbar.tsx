'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search, Sun, Moon, Menu, X, User, Mountain, LogOut, ChevronDown,
} from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { createSearchIndex, searchTrails } from '@/lib/search';
import { trails } from '../../../data/trails';
import { createClient } from '@/lib/supabase/client';
import type { Trail } from '@/types/trail';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { usePathname } from 'next/navigation';

// ─── Search modal ──────────────────────────────────────────────────────────
const searchIndex = createSearchIndex(trails);

function SearchModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Trail[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setActiveIdx(-1);
    setResults(val.trim().length >= 2 ? searchTrails(searchIndex, val).slice(0, 8) : []);
  };

  const navigate = useCallback((trail: Trail) => {
    onClose();
    router.push(`/trails/${trail.slug}`);
  }, [router, onClose]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && activeIdx >= 0) { e.preventDefault(); navigate(results[activeIdx]); }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center pt-16 px-4 bg-black/60 backdrop-blur-sm"
      role="dialog" aria-modal="true" aria-label="Search trails"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-2xl bg-[var(--card)] rounded-2xl shadow-2xl overflow-hidden border border-[var(--border)]">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
          <Search className="w-5 h-5 text-[var(--muted)] flex-shrink-0" />
          <input
            ref={inputRef} type="search" value={query}
            onChange={handleChange} onKeyDown={handleKeyDown}
            placeholder="Search trails by name, region, or tag…"
            className="flex-1 bg-transparent text-[var(--card-fg)] placeholder-[var(--muted)] text-base outline-none"
            aria-label="Search trails" aria-autocomplete="list"
            aria-controls="search-results"
            aria-activedescendant={activeIdx >= 0 ? `result-${activeIdx}` : undefined}
          />
          <button onClick={onClose} aria-label="Close search" className="text-[var(--muted)] hover:text-[var(--card-fg)] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {results.length > 0 && (
          <ul id="search-results" role="listbox" aria-label="Search results"
            className="max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
            {results.map((trail, idx) => (
              <li key={trail.slug} id={`result-${idx}`} role="option" aria-selected={idx === activeIdx}>
                <button
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                    idx === activeIdx ? 'bg-forest-50 dark:bg-forest-800' : 'hover:bg-[var(--sidebar)]'
                  }`}
                  onClick={() => navigate(trail)}
                >
                  <span className="flex-shrink-0 mt-1.5 w-2 h-2 rounded-full bg-forest-500" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-medium text-[var(--card-fg)] truncate">{trail.name}</div>
                    <div className="text-sm text-[var(--muted)]">{trail.region} · {trail.country} · {trail.difficulty}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
        {query.length >= 2 && results.length === 0 && (
          <p className="px-4 py-6 text-center text-[var(--muted)] text-sm">No trails found for &quot;{query}&quot;</p>
        )}
        {query.length === 0 && (
          <p className="px-4 py-4 text-center text-[var(--muted)] text-sm">Type to search 51 trails across India and Nepal</p>
        )}
      </div>
    </div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────
export default function Navbar() {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Prevent SSR mismatch on theme icon
  useEffect(() => {
    // Use a microtask so the setState doesn't fire synchronously in the effect body
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Auth state
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Scroll shadow — also track "past hero" for transparent-over-hero home page
  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 10);
      // Navbar becomes solid after scrolling past ~80px
      setPastHero(window.scrollY > 80);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const handler = () => setMenuOpen(false);
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleTheme = () => {
    if (theme === 'system') setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    else setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { href: '/explore', label: 'Explore' },
    { href: '/#about', label: 'About' },
  ];

  return (
    <>
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isHome && !pastHero
          ? 'bg-transparent border-b border-transparent'
          : scrolled
            ? 'bg-[var(--card)]/90 backdrop-blur-md shadow-sm border-b border-[var(--border)]'
            : 'bg-[var(--card)] border-b border-[var(--border)]'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Main navigation">

          {/* Logo */}
          <Link href="/" className={`flex items-center gap-2 transition-colors ${
            isHome && !pastHero
              ? 'text-white hover:text-gray-200'
              : 'text-forest-700 dark:text-forest-400 hover:text-forest-600 dark:hover:text-forest-300'
          }`} aria-label="Trail Explorer home">
            <Mountain className="w-6 h-6" aria-hidden="true" />
            <span className="font-display font-bold text-xl tracking-wide">Trail Explorer</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={`text-sm font-medium transition-colors ${
                isHome && !pastHero
                  ? 'text-white/90 hover:text-white'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}>
                {label}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <button onClick={() => setSearchOpen(true)} aria-label="Open search"
              className={`p-2 rounded-lg transition-colors ${
                isHome && !pastHero
                  ? 'text-white/80 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--muted)] hover:bg-[var(--sidebar)] hover:text-[var(--foreground)]'
              }`}>
              <Search className="w-5 h-5" />
            </button>

            {/* Theme toggle — only render icon after mount to prevent hydration mismatch */}
            <button onClick={toggleTheme}
              aria-label={mounted && resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`p-2 rounded-lg transition-colors ${
                isHome && !pastHero
                  ? 'text-white/80 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--muted)] hover:bg-[var(--sidebar)] hover:text-[var(--foreground)]'
              }`}>
              {/* Fixed-size container prevents layout shift before mount */}
              <span className="block w-5 h-5">
                {mounted && (resolvedTheme === 'dark'
                  ? <Sun className="w-5 h-5" />
                  : <Moon className="w-5 h-5" />
                )}
              </span>
            </button>

            {/* Auth — desktop */}
            <div className="hidden md:flex items-center gap-2 ml-1">
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(o => !o)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--foreground)] hover:bg-[var(--sidebar)] transition-colors"
                    aria-expanded={userMenuOpen} aria-haspopup="true"
                  >
                    <span className="w-7 h-7 rounded-full bg-forest-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {(user.email ?? 'U')[0].toUpperCase()}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[var(--muted)]" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-1 w-56 bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-lg py-1 z-50">
                      <div className="px-4 py-2 border-b border-[var(--border)]">
                        <p className="text-xs text-[var(--muted)]">Signed in as</p>
                        <p className="text-sm font-medium text-[var(--card-fg)] truncate">{user.email}</p>
                      </div>
                      <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--card-fg)] hover:bg-[var(--sidebar)] transition-colors">
                        <User className="w-4 h-4" /> Profile
                      </Link>
                      <button onClick={handleSignOut}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-[var(--sidebar)] transition-colors">
                        <LogOut className="w-4 h-4" /> Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login" className={`text-sm font-medium px-3 py-1.5 transition-colors ${
                    isHome && !pastHero ? 'text-white/80 hover:text-white' : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}>
                    Sign In
                  </Link>
                  <Link href="/register" className="text-sm font-semibold bg-forest-600 hover:bg-forest-700 text-white px-4 py-1.5 rounded-lg transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen} aria-controls="mobile-menu"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isHome && !pastHero
                  ? 'text-white/80 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--muted)] hover:bg-[var(--sidebar)]'
              }`}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-[var(--border)] bg-[var(--card)] px-4 py-4 flex flex-col gap-3">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[var(--foreground)] hover:text-forest-600 dark:hover:text-forest-400 py-1 transition-colors">
                {label}
              </Link>
            ))}
            <hr className="border-[var(--border)]" />
            {user ? (
              <>
                <div className="flex items-center gap-2 py-1">
                  <span className="w-7 h-7 rounded-full bg-forest-600 text-white flex items-center justify-center text-xs font-bold">
                    {(user.email ?? 'U')[0].toUpperCase()}
                  </span>
                  <span className="text-sm text-[var(--foreground)] truncate">{user.email}</span>
                </div>
                <Link href="/profile" onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)] py-1">
                  <User className="w-4 h-4" /> Profile
                </Link>
                <button onClick={handleSignOut}
                  className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400 py-1">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)] hover:text-forest-600 py-1 transition-colors">
                  <User className="w-4 h-4" /> Sign In
                </Link>
                <Link href="/register" onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-center bg-forest-600 hover:bg-forest-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </header>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
