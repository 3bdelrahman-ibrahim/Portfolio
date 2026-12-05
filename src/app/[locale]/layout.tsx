import { notFound } from 'next/navigation';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '../globals.css';
import { isLocale, locales, publicPath } from '../../data/site';
import { Header } from '../../components/controls';
import { ScrollReveal } from '../../components/scroll-reveal';
import { Footer } from '../../components/sections';

export function generateStaticParams() { return locales.map(locale => ({locale})); }

export default async function Layout({children,params}: LayoutProps<'/[locale]'>) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={GeistSans.variable + ' ' + GeistMono.variable} suppressHydrationWarning>
    <head>{/* Load the stored theme before paint to avoid a flash on navigation. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={publicPath('/theme.js')}/>
    </head>
    <body id="top"><a className="skip" href="#content">{locale === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a><Header locale={locale}/><main id="content">{children}</main><ScrollReveal/><Footer locale={locale}/></body>
  </html>;
}
