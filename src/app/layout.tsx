import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { BUSINESS_INFO } from '@/lib/constants';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'XVI Barber Lens - Barbier Haut de Gamme à Lens',
  description:
    'Découvrez XVI Barber Lens, votre barbier premium au 38 Rue de la Paix à Lens. Prenez rendez-vous en ligne pour une coupe, taille de barbe ou un soin.',
  openGraph: {
    title: 'XVI Barber Lens - Barbier Haut de Gamme à Lens',
    description:
      'Service de barbier premium à Lens. Coupes, tailles de barbe, soins et plus. Réservez votre expérience unique.',
    url: 'https://xvi-barber-lens.com', // Replace with actual domain
    siteName: 'XVI Barber Lens',
    images: [
      {
        url: 'https://picsum.photos/seed/100/1200/630', // Replace with a branded OG image
        width: 1200,
        height: 630,
        alt: 'Ambiance du salon XVI Barber Lens',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS_INFO.name,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '38 Rue de la Paix',
    addressLocality: 'Lens',
    postalCode: '62300',
    addressCountry: 'FR',
  },
  telephone: BUSINESS_INFO.phone,
  openingHours: [
    'Su 14:00-20:00',
    'Mo 10:00-20:00',
    'Tu 10:00-20:00',
    'We 10:00-20:00',
    'Th 10:00-20:00',
    'Fr 10:00-20:00',
    'Sa 10:00-20:00',
  ],
  url: BUSINESS_INFO.booking_url,
  image: 'https://picsum.photos/seed/100/1920/1080', // Replace with actual image
  priceRange: '€€',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
