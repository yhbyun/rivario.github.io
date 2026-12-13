'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from 'lucide-react';

/** Scroll to a section on the current page (instant under reduced motion). */
export function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

export default function SiteNav() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const onBookmarks = pathname.startsWith('/bookmarks');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    try {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark' || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        setDarkMode(true);
      } else {
        setDarkMode(false);
      }
    } catch (error) {
      console.error('Error reading theme from localStorage:', error);
      setDarkMode(false); // Default to light mode if there's an error
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // On the home page the section links scroll; elsewhere they go to the home page's sections.
  const sectionLink = (id: string, label: string) => (
    <a
      href={`/#${id}`}
      onClick={onHome ? e => scrollToSection(e, id) : undefined}
      className="nav__link"
    >
      {label}
    </a>
  );

  return (
    <nav className="nav" aria-label="Main">
      <div className="doc nav__inner">
        <Link href="/" className="wordmark" aria-label="rivario.com, home">
          <svg className="wordmark__mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#FF2D20" />
            <path d="M8 9.5L14.5 16L8 22.5M16.5 22.5H24.5" fill="none" stroke="#fff" strokeWidth="4.2" />
          </svg>
          rivario.com
        </Link>
        <div className="nav__links">
          {sectionLink('topicbz', 'topic.bz')}
          {sectionLink('laravelrocks', 'laravelrocks')}
          <Link href="/bookmarks/" className="nav__link" aria-current={onBookmarks ? 'page' : undefined}>Bookmarks</Link>
          {sectionLink('about', 'About')}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="btn btn--icon"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
