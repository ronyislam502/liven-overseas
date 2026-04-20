import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
// import FloatingContact from '@/components/FloatingContact';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Liven Overseas Ltd',
  description: 'Your trusted partner for global education, manpower recruitment, visa assistance, air ticketing, and travel services.',
  icons: {
    icon: "https://res.cloudinary.com/dfacdgxdm/image/upload/q_auto/f_auto/v1776684082/Screenshot_2026-04-20_172053_li5ltp.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(
        inter.variable, 
        outfit.variable,
        "min-h-screen bg-background font-sans antialiased"
      )}>
        <Navigation />
        <main className="relative flex min-h-screen flex-col">
          {children}
        </main>
        <Footer />
        {/* <FloatingContact /> */}
      </body>
    </html>
  );
}