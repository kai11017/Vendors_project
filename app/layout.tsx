import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VendorWise Assistant - Your AI Business Partner',
  description: 'Conversational AI assistant for street food vendors to track sales, manage waste, and access government schemes',
  manifest: '/manifest.json',
  themeColor: '#3B82F6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3B82F6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="VendorWise" />
      </head>
      <body className={`${inter.className} bg-gradient-to-br from-blue-50 to-orange-50 min-h-screen`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}