import Link from 'next/link';
import { Phone, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold text-primary">
          Clean<span className="text-secondary">Kyiv</span>
        </Link>
        <div className="hidden space-x-8 md:flex">
          <Link href="/posluhy/prybyrannia-kvartyr" className="text-sm font-medium hover:text-primary transition-colors">Послуги</Link>
          <Link href="/tsiny" className="text-sm font-medium hover:text-primary transition-colors">Ціни</Link>
          <Link href="/raiony/pecherskyi" className="text-sm font-medium hover:text-primary transition-colors">Райони</Link>
          <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">Блог</Link>
          <Link href="/kontakty" className="text-sm font-medium hover:text-primary transition-colors">Контакти</Link>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+380441234567" className="hidden items-center gap-2 font-semibold text-primary lg:flex">
            <Phone size={18} />
            (044) 123-45-67
          </a>
          <button className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-all">
            Замовити
          </button>
          <button className="md:hidden">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}