import './globals.css';
import { Inter, Poppins } from 'next/font/google';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-poppins', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://nova-front.example.com'),
  title: {
    default: 'NovaFront – Creative Frontend Design Agency',
    template: '%s • NovaFront'
  },
  description: 'A modern, motion-first frontend design agency website built with Next.js',
  openGraph: {
    title: 'NovaFront – Creative Frontend Design Agency',
    description: 'We craft immersive, performant web experiences.',
    url: 'https://nova-front.example.com',
    siteName: 'NovaFront',
    images: [
      { url: 'https://placehold.co/1200x630/png?text=NovaFront+OG', width: 1200, height: 630, alt: 'NovaFront' }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NovaFront – Creative Frontend Design Agency',
    description: 'We craft immersive, performant web experiences.',
    images: ['https://placehold.co/1200x630/png?text=NovaFront+OG']
  },
  icons: { icon: '/favicon.ico' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="min-h-screen selection:bg-brand-500/30 selection:text-white">
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
