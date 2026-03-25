import Link from 'next/link';
import { Facebook, Instagram, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">CleanKyiv</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Професійні клінінгові послуги в Києві з 2018 року. Ми дбаємо про чистоту вашого дому та офісу.
            </p>
            <div className="flex space-x-4">
              <Instagram className="text-slate-400 hover:text-primary cursor-pointer" size={20} />
              <Facebook className="text-slate-400 hover:text-primary cursor-pointer" size={20} />
              <Send className="text-slate-400 hover:text-primary cursor-pointer" size={20} />
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Послуги</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/posluhy/prybyrannia-kvartyr" className="hover:text-primary">Прибирання квартир</Link></li>
              <li><Link href="/posluhy/prybyrannia-pislia-remontu" className="hover:text-primary">Після ремонту</Link></li>
              <li><Link href="/posluhy/heneralne-prybyrannia" className="hover:text-primary">Генеральне прибирання</Link></li>
              <li><Link href="/posluhy/khimchystka-mebliv" className="hover:text-primary">Хімчистка меблів</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Райони Києва</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/raiony/pecherskyi" className="hover:text-primary">Печерськ</Link></li>
              <li><Link href="/raiony/obolonskyi" className="hover:text-primary">Оболонь</Link></li>
              <li><Link href="/raiony/darnytskyi" className="hover:text-primary">Дарниця / Позняки</Link></li>
              <li><Link href="/raiony/shevchenkivskyi" className="hover:text-primary">Шевченківський</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Контакти</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Київ, вул. Хрещатик, 1</li>
              <li>+38 (044) 123-45-67</li>
              <li>info@cleankyiv.com.ua</li>
              <li>Пн-Нд: 08:00 - 21:00</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t pt-8 text-center text-xs text-slate-500">
          © 2024 CleanKyiv. Всі права захищені. <Link href="/privacy-policy" className="underline">Політика конфіденційності</Link>
        </div>
      </div>
    </footer>
  );
}