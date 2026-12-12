import type { Metadata } from "next";
import "./globals.css";
import { sharedOpenGraph, sharedTwitter } from "./shared-metadata";

export const metadata: Metadata = {
  metadataBase: new URL("https://rivario.com"),
  title: "rivario.com",
  description: "YongHun Byun is a web developer in South Korea who builds and runs topic.bz at Exporum and writes laravelrocks.com, a Korean blog about Laravel.",
  // Each page sets its own canonical URL and og:url; these are the home page's.
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/" },
  twitter: sharedTwitter,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-44X0VW65EY"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-44X0VW65EY');
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&family=Atkinson+Hyperlegible+Mono:wght@400&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
