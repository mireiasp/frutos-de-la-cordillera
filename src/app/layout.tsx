import type { Metadata } from 'next';
import { Bitter, Nunito_Sans } from 'next/font/google';
import type { ReactNode } from 'react';

import { DevBanner } from '@/components/dev-banner';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { EncuestaProvider } from '@/lib/encuesta/store';
import { siteUrl } from '@/lib/seo';
import { site } from '@/lib/site';

import './globals.css';

export const dynamic = 'force-dynamic';

// Every page's <title> is `<its metadata.title> · <site name>`; canonical URLs and social images resolve on siteUrl().
export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(await siteUrl()),
    title: { default: site.name, template: `%s · ${site.name}` },
    description: site.description,
    icons: { icon: site.logo || '/site-icon.svg' },
  };
}

const heading = Bitter({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const body = Nunito_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const fonts = `${heading.variable} ${body.variable}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={fonts} lang="es">
      <body className="flex min-h-dvh flex-col bg-cream font-sans text-ink antialiased">
        <EncuestaProvider>
          <a
            className="sr-only z-50 bg-ink px-4 py-3 font-bold text-cream focus:not-sr-only focus:fixed focus:left-2 focus:top-2"
            href="#contenido"
          >
            Saltar al contenido
          </a>
          <SiteHeader />
          <div className="flex-1" id="contenido" tabIndex={-1}>
            {children}
          </div>
          <SiteFooter />
        </EncuestaProvider>
        <DevBanner />
      </body>
    </html>
  );
}
