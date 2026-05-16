import type { Metadata } from 'next';
import { Space_Grotesk, Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import { Lenis } from '@/components/common/Lenis';
import { CustomCursor } from '@/components/common/CustomCursor';
import { PageLoader } from '@/components/common/PageLoader';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { GlobalBackground } from '@/components/common/GlobalBackground';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-fira-code',
});

export const metadata: Metadata = {
  title: 'Abdul Wahab - Full Stack Developer',
  description: 'Premium portfolio of Abdul Wahab, a passionate Full Stack Developer specializing in React, Next.js, and Node.js. Building beautiful, scalable web applications.',
  keywords: 'Full Stack Developer, React, Next.js, Node.js, Web Development, Portfolio',
  authors: [{ name: 'Abdul Wahab', url: 'https://github.com/wahabx32' }],
  openGraph: {
    title: 'Abdul Wahab - Full Stack Developer',
    description: 'Premium portfolio of Abdul Wahab, a passionate Full Stack Developer.',
    type: 'website',
    url: 'https://abdulwahab.dev',
    siteName: 'Abdul Wahab Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Wahab - Full Stack Developer',
    description: 'Premium portfolio of Abdul Wahab, a passionate Full Stack Developer.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#050505" />
        <meta name="msapplication-TileColor" content="#050505" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${firaCode.variable} bg-dark-bg text-accent-soft-white antialiased`}
      >
        <GlobalBackground />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <PageLoader />
          <CustomCursor />
          <ScrollProgress />
          <Lenis>{children}</Lenis>
        </div>
      </body>
    </html>
  );
}
