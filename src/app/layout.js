import { Inter, Fraunces, JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Muhammad Abubakar — Software Engineer & Web Developer',
  description:
    'Portfolio of Muhammad Abubakar — Software Engineer & Web Developer crafting modern, responsive web experiences.',
  keywords: [
    'Muhammad Abubakar',
    'Web Developer',
    'Software Engineer',
    'React',
    'Next.js',
    'Tailwind CSS',
    'MongoDB',
    'Pakistan',
  ],
  authors: [{ name: 'Muhammad Abubakar' }],
  openGraph: {
    title: 'Muhammad Abubakar — Software Engineer & Web Developer',
    description:
      'I build fast, accessible, and thoughtfully designed web applications — from interface to database.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-copper/30 selection:text-ink">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1714',
              color: '#f6f1ea',
              border: '1px solid rgba(246, 241, 234, 0.1)',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
      </body>
    </html>
  );
}
