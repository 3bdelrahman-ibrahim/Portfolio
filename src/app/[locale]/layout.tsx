import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import { GeistMono } from 'geist/font/mono';
import '../globals.css';
import { isLocale, locales, publicPath } from '../../data/site';
import { Header } from '../../components/controls';
import { ScrollReveal } from '../../components/scroll-reveal';
import { InteractiveBackground } from '../../components/interactive-background';
import { Footer } from '../../components/sections';

const inter = localFont({
  src: '../fonts/inter-variable.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
  preload: false,
  fallback: ['Arial', 'sans-serif'],
});

const bricolage = localFont({
  src: '../fonts/bricolage-grotesque-variable.woff2',
  weight: '200 800',
  variable: '--font-bricolage',
  display: 'swap',
  preload: false,
  fallback: ['Arial', 'sans-serif'],
});

const tanHeadline = localFont({
  src: '../fonts/tan-headline-Regular.woff2',
  weight: '400',
  variable: '--font-tan-headline',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'serif'],
});

const thmanyahSans = localFont({
  src: [
    { path: '../fonts/thmanyah/thmanyahsans-Light.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahsans-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahsans-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-thmanyah-sans',
  display: 'swap',
  preload: false,
  fallback: ['Arial', 'sans-serif'],
});

const thmanyahText = localFont({
  src: [
    { path: '../fonts/thmanyah/thmanyahseriftext-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahseriftext-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-thmanyah-text',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'serif'],
});

const thmanyahDisplay = localFont({
  src: [
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Light.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/thmanyah/thmanyahserifdisplay-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-thmanyah-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'serif'],
});

export function generateStaticParams() { return locales.map(locale => ({locale})); }

export default async function Layout({children,params}: LayoutProps<'/[locale]'>) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={[GeistMono.variable, ...(locale === 'ar' ? [thmanyahSans.variable, thmanyahDisplay.variable, thmanyahText.variable] : [inter.variable, bricolage.variable, tanHeadline.variable])].join(' ')} suppressHydrationWarning>
    <head>{/* Apply the theme before paint to avoid a flash on navigation. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={publicPath('/theme.js')}/>
    </head>
    <body id="top"><InteractiveBackground/><a className="skip" href="#content">{locale === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a><Header locale={locale}/><main id="content">{children}</main><ScrollReveal/><Footer locale={locale}/></body>
  </html>;
}
