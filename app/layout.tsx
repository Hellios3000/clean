import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Клінінг Київ - Професійне прибирання квартир та офісів | CleanKyiv',
  description: 'Найкраща клінінгова компанія в Києві. Прибирання після ремонту, генеральне прибирання, миття вікон та хімчистка. Працюємо по всьому Києву та області.',
  keywords: 'клінінг київ, прибирання квартир київ, клінінгова компанія київ, миття вікон, прибирання після ремонту',
  openGraph: {
    title: 'CleanKyiv - Професійний Клінінг у Києві',
    description: 'Замовляйте професійне прибирання квартир та офісів. Висока якість, доступні ціни.',
    locale: 'uk_UA',
    type: 'website',
  },
  alternates: {
    canonical: 'https://cleankyiv.com.ua',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={cn(inter.className, "min-h-screen bg-white text-dark")}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}