import Providers from '@/components/shared/Provider';
import type { Metadata } from 'next';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import './globals.css';
import localFont from 'next/font/local';
import NextTopLoader from 'nextjs-toploader';

const roboto = localFont({
  src: [
    { path: '../../public/assets/fonts/Roboto-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../../public/assets/fonts/Roboto-Medium.ttf', weight: '500', style: 'normal' },
    { path: '../../public/assets/fonts/Roboto-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../../public/assets/fonts/Roboto-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Export Corner',
  description: 'This is e-commerce application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable}`}>
        <NextTopLoader color="orange" height={4} showSpinner={false} />
        <main>
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
