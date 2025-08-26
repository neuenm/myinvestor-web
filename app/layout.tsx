import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/components/providers/QueryProvider';
import { LateralMenu } from '@/components';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'MyInvestor',
  description: 'Administra tus inversiones',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-blue-50 px-4 md:px-12 py-6 min-h-screen`}
      >
        <QueryProvider>
          <div className='flex flex-col md:flex-row '>
            <div className='w-full md:w-1/4 pt-6'>
              <LateralMenu />
            </div>
            <div className='w-full md:w-3/4'>{children}</div>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
