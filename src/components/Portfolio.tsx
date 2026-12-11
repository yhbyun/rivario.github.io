'use client'

import Image from "next/image";
import SiteNav, { scrollToSection } from './SiteNav';
import SiteFooter from './SiteFooter';

export default function Portfolio() {
  return (
    <div>
      <SiteNav />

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
            <a href="#contact" onClick={e => scrollToSection(e, 'contact')} className="link">Get in touch</a>{' '}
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

      <SiteFooter />
    </div>
  );
}
