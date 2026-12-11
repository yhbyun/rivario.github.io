'use client'

import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import Image from "next/image";

export default function Portfolio() {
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

  const toggleDarkMode = (): void => {
    setDarkMode(!darkMode);
  };

  // Smooth scroll handler (instant under reduced motion)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const year = new Date().getFullYear();

  return (
    <div>
      {/* Navigation */}
      <nav className="nav" aria-label="Main">
        <div className="doc nav__inner">
          <a href="#" className="wordmark" aria-label="rivario.com, home">rivario.com</a>
          <div className="nav__links">
            <a href="#about" onClick={e => handleNavClick(e, 'about')} className="nav__link">About</a>
            <a href="#contact" onClick={e => handleNavClick(e, 'contact')} className="nav__link">Contact</a>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="btn btn--icon"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      <main className="doc">
        {/* Intro */}
        <section className="intro" aria-label="Introduction">
          <div className="portrait" data-slot="portrait" data-alt="A portrait of YongHun Byun">
            <Image src="profile2.png" alt="" width={441} height={565} priority />
          </div>
          <h1>YongHun Byun</h1>
          <p className="lead">
            I&apos;m a web developer in South Korea. At Exporum I build and run{' '}
            <a href="https://topic.bz" className="link">topic.bz</a>, a B2B marketplace for Korean products.
          </p>
          <p className="lead">
            The quickest way to reach me is{' '}
            <a href="mailto:yonghunbyun@gmail.com" className="link link--strong">email</a>.
          </p>
        </section>

        {/* Work */}
        <section className="block" aria-labelledby="work-title">
          <h2 id="work-title">topic.bz</h2>
          <p>
            Buyers find products from companies that exhibited at Cafe Show Seoul and other Exporum trade
            shows, then send an inquiry or a request for quotation. I develop and operate it, from the
            Laravel backend to the pages buyers use.
          </p>
          <div className="shots">
            <figure className="shot">
              <Image src="work/topicbz-home.jpg" alt="The topic.bz home page: a search bar over a photograph of a trade show floor" width={2000} height={1250} />
              <figcaption>The home page.</figcaption>
            </figure>
            <figure className="shot">
              <Image src="work/topicbz-products.jpg" alt="The topic.bz product list, filtered by category and trade show" width={2000} height={1250} />
              <figcaption>Products, filtered by category and trade show.</figcaption>
            </figure>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="block">
          <h2>About</h2>
          <p>
            Most of my work is in Laravel. Its syntax is clean and it covers most of what a web application
            needs, so it&apos;s where I start.
          </p>
          <p>
            Around it: PHP and JavaScript, MySQL, Docker and Git, and RESTful APIs between the pieces. I work
            across the stack, from frontend to backend and from the database to deployment.
          </p>
          <p>
            I&apos;m open to new opportunities and projects.{' '}
            <a href="#contact" onClick={e => handleNavClick(e, 'contact')} className="link">Get in touch</a>{' '}
            with a question, or just to say hi.
          </p>
        </section>

        {/* Contact Section */}
        <section id="contact" className="block">
          <h2>Contact</h2>
          <dl className="contact">
            <div>
              <dt>Email</dt>
              <dd><a href="mailto:yonghunbyun@gmail.com" className="link">yonghunbyun@gmail.com</a></dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a href="https://github.com/yhbyun" className="link">github.com/yhbyun</a></dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a href="https://www.linkedin.com/in/yonghunbyun/" className="link">linkedin.com/in/yonghunbyun</a></dd>
            </div>
          </dl>
        </section>
      </main>

      {/* Footer */}
      <footer className="doc">
        <div className="footer">
          <p>© {year} rivario.com</p>
        </div>
      </footer>
    </div>
  );
}
