'use client'

import type { ReactNode } from 'react';
import Image from "next/image";
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

/** The intro's facts, laid out like the output of `php artisan about`. */
const about: { title: string; rows: [string, ReactNode][] }[] = [
  {
    title: 'Now',
    rows: [
      ['Works at', 'Exporum, Seoul'],
      ['Builds', <a key="t" href="https://topic.bz" className="link">topic.bz</a>],
      ['Writes', <a key="l" href="https://laravelrocks.com" className="link">laravelrocks.com</a>],
    ],
  },
  {
    title: 'Stack',
    rows: [
      ['Backend', 'Laravel, PHP'],
      ['Frontend', 'JavaScript, Vue'],
      ['Data', 'MySQL'],
      ['Shipping', 'Docker, Git'],
    ],
  },
  {
    title: 'Code',
    rows: [
      ['On GitHub since', '2011'],
      ['Public repositories', '352'],
      ['Packagist installs', '808'],
    ],
  },
];

const repos = [
  {
    name: 'laravel-bookmark',
    url: 'https://github.com/yhbyun/laravel-bookmark',
    tech: 'Laravel',
    stars: 154,
    what: 'A visual bookmark organizer with page screenshots, tags, pinning and a Chrome extension.',
  },
  {
    name: 'alarm-clock',
    url: 'https://github.com/yhbyun/alarm-clock',
    tech: 'atom-shell',
    stars: 19,
    what: 'A desktop alarm clock built on atom-shell, the framework that was later renamed Electron.',
  },
  {
    name: 'nova-kakao-address',
    url: 'https://github.com/yhbyun/nova-kakao-address',
    tech: 'Laravel Nova',
    stars: 6,
    what: 'A Nova field that looks up an address and fills in its latitude and longitude from Kakao Maps.',
  },
  {
    name: 'ghost-player',
    url: 'https://github.com/yhbyun/ghost-player',
    tech: 'Electron, TypeScript',
    stars: 0,
    what: 'A semi-transparent video player that stays on top of other windows, for YouTube, Netflix and local files.',
  },
];

export default function Portfolio() {
  return (
    <div>
      <SiteNav />

      <main className="doc">
        {/* Intro */}
        <section className="intro" aria-label="Introduction">
          <h1 className="byline">Rivario Byun <span>Seoul</span></h1>
          <p className="statement">I build Laravel applications and keep them running.</p>
          <p className="lead">
            At Exporum I build and run <a href="https://topic.bz" className="link">topic.bz</a>, a B2B
            marketplace for Korean products, from the database to deployment. On the side I write{' '}
            <a href="https://laravelrocks.com" className="link">laravelrocks.com</a> and publish small tools
            on GitHub.
          </p>

          <figure className="artisan" aria-label="Facts about Rivario Byun, in the format of php artisan about">
            <p className="artisan__cmd" aria-hidden="true"><span>$</span> php artisan about</p>
            {about.map(section => (
              <dl key={section.title} className="artisan__section">
                <dt className="artisan__title">{section.title}</dt>
                {section.rows.map(([key, value]) => (
                  <dd key={key} className="artisan__row">
                    <span className="artisan__key">{key}</span>
                    <span className="artisan__dots" aria-hidden="true" />
                    <span className="artisan__value">{value}</span>
                  </dd>
                ))}
              </dl>
            ))}
          </figure>
        </section>

        {/* Work */}
        <section id="topicbz" className="block project" aria-labelledby="work-title">
          <div className="project__text">
            <h2 id="work-title">topic.bz</h2>
            <p>
              Buyers find products from companies that exhibited at Cafe Show Seoul and other Exporum trade
              shows, then send an inquiry or a request for quotation. I develop and operate it end to end.
            </p>
          </div>
          <div className="shots">
            <figure className="shot">
              <a href="https://topic.bz/" className="shot__link">
                <Image src="work/topicbz-home.jpg" alt="The topic.bz home page: a search bar over a photograph of a trade show floor" width={2000} height={1250} />
              </a>
              <figcaption>The home page.</figcaption>
            </figure>
            <figure className="shot">
              <a href="https://topic.bz/products" className="shot__link">
                <Image src="work/topicbz-products.jpg" alt="The topic.bz product list, filtered by category and trade show" width={2000} height={1250} />
              </a>
              <figcaption>Products, filtered by category and trade show.</figcaption>
            </figure>
          </div>
        </section>

        {/* Writing */}
        <section id="laravelrocks" className="block project" aria-labelledby="laravelrocks-title">
          <div className="project__text">
            <h2 id="laravelrocks-title">laravelrocks</h2>
            <p>
              <a href="https://laravelrocks.com" className="link">laravelrocks.com</a> is my blog about
              Laravel. For years it collected tips. Now that Laravel Rust and Laravel Go are in beta, each post
              takes one feature and puts the PHP, Rust and Go versions side by side.
            </p>
          </div>
          <div className="shots">
            <figure className="shot">
              <a href="https://laravelrocks.com/" className="shot__link">
                <Image src="work/laravelrocks-home.jpg" alt="The laravelrocks home page: the headline “Laravel, now in PHP · Rust · Go” over the featured post" width={2000} height={1250} />
              </a>
              <figcaption>The home page.</figcaption>
            </figure>
            <figure className="shot">
              <a href="https://laravelrocks.com/posts/hello-world-php-rust-go/" className="shot__link">
                <Image src="work/laravelrocks-post.jpg" alt="A laravelrocks post: a route definition under PHP, Rust and Go tabs" width={2000} height={1250} />
              </a>
              <figcaption>A post, with the code under PHP, Rust and Go tabs.</figcaption>
            </figure>
          </div>
        </section>

        {/* Open source */}
        <section id="code" className="block" aria-labelledby="code-title">
          <h2 id="code-title">Open source</h2>
          <p>Things I&apos;ve built and published on GitHub.</p>
          <ul className="repos">
            {repos.map(r => (
              <li key={r.name} className="repo">
                <a href={r.url} className="link repo__name">{r.name}</a>
                <p className="repo__what">{r.what}</p>
                <span className="repo__tech">{r.tech}</span>
                <span className="repo__stars">{r.stars > 0 ? `${r.stars} stars` : ''}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* About */}
        <section id="about" className="block about">
          <div className="portrait" data-slot="portrait" data-alt="A portrait of Rivario Byun">
            <Image src="profile2.png" alt="" width={441} height={565} />
          </div>
          <div className="about__text">
            <h2>About</h2>
            <p>
              Most of my work is in Laravel. Its syntax is clean and it covers most of what a web application
              needs, so it&apos;s where I start.
            </p>
            <p>
              I work across the stack, from the database to deployment.
            </p>
            <p>
              Outside work I build small desktop tools in Electron. One of them,{' '}
              <a href="https://github.com/yhbyun/ritmo-romantica" className="link">ritmo-romantica</a>, plays a
              Peruvian radio station with the lyrics on screen, so I can practise Spanish while I listen.
            </p>
            <p>
              I&apos;m open to new opportunities and projects.
            </p>
          </div>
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

      <SiteFooter />
    </div>
  );
}
