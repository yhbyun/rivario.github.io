import type { Metadata } from 'next';
import Image from 'next/image';
import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';
import data from '../../data/bookmarks.json';
import { sharedOpenGraph } from '../shared-metadata';

export const metadata: Metadata = {
  title: 'Bookmarks · rivario.com',
  description: 'Pages YongHun Byun has saved, exported from Markly.',
  alternates: { canonical: '/bookmarks/' },
  openGraph: { ...sharedOpenGraph, url: '/bookmarks/' },
};

type Bookmark = {
  url: string;
  title: string;
  description: string | null;
  tags: string[];
  createdAt: string;
  thumbnail: { src: string; width: number; height: number } | null;
};

const bookmarks: Bookmark[] = data.bookmarks;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Seoul' });

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

export default function BookmarksPage() {
  return (
    <div>
      <SiteNav />

      <main className="doc">
        <section className="intro" aria-labelledby="bookmarks-title">
          <h1 id="bookmarks-title">Bookmarks</h1>
          <p className="lead">
            Pages I&apos;ve saved, exported from Markly. Last updated{' '}
            <time dateTime={data.exportedAt}>{formatDate(data.exportedAt)}</time>.
          </p>
        </section>

        <section className="block" aria-label="Saved pages">
          <ul className="marks">
            {bookmarks.map((b) => (
              <li key={b.url} className="mark">
                <a href={b.url} className="mark__thumb" tabIndex={-1} aria-hidden="true">
                  {b.thumbnail ? (
                    <Image src={b.thumbnail.src} alt="" width={b.thumbnail.width} height={b.thumbnail.height} />
                  ) : (
                    <span>{hostOf(b.url)}</span>
                  )}
                </a>
                <h2 className="mark__title">
                  <a href={b.url} className="link">{b.title}</a>
                </h2>
                <p className="mark__meta">
                  {hostOf(b.url)} · <time dateTime={b.createdAt}>{formatDate(b.createdAt)}</time>
                </p>
                {b.description && <p className="mark__desc">{b.description}</p>}
                {b.tags.length > 0 && (
                  <ul className="mark__tags" aria-label="Tags">
                    {b.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
