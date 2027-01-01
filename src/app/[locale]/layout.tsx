import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '../globals.css';
import { isLocale, locales, publicPath } from '../../data/site';
import { Header } from '../../components/controls';
import { ScrollReveal } from '../../components/scroll-reveal';
import { InteractiveBackground } from '../../components/interactive-background';
import { Footer } from '../../components/sections';

const thmanyahDisplay = localFont({
  src: [
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-thmanyah-display',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export function generateStaticParams() { return locales.map(locale => ({locale})); }

export default async function Layout({children,params}: LayoutProps<'/[locale]'>) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={[GeistSans.variable, GeistMono.variable, thmanyahDisplay.variable].join(' ')} suppressHydrationWarning>
    <head>{/* Apply the theme before paint to avoid a flash on navigation. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={publicPath('/theme.js')}/>
    </head>
    <body id="top"><InteractiveBackground/><a className="skip" href="#content">{locale === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a><Header locale={locale}/><main id="content">{children}</main><ScrollReveal/><Footer locale={locale}/></body>
  </html>;
}
