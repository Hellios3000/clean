import { CheckCircle2, ShieldCheck, Clock, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  { title: 'Генеральне прибирання', price: 'від 45 грн/м²', link: '/posluhy/heneralne-prybyrannia', desc: 'Повний комплекс робіт для ідеальної чистоти вашої оселі.' },
  { title: 'Після ремонту', price: 'від 60 грн/м²', link: '/posluhy/prybyrannia-pislia-remontu', desc: 'Видалення будівельного пилу, залишків фарби та шпаклівки.' },
  { title: 'Миття вікон', price: 'від 150 грн/вікно', link: '/posluhy/myttia-vikon', desc: 'Кристальна чистота вікон, рам та підвіконня без розводів.' },
  { title: 'Хімчистка меблів', price: 'від 500 грн', link: '/posluhy/khimchystka-mebliv', desc: 'Видалення плям та неприємних запахів з диванів та матраців.' }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Професійний <span className="text-primary">клінінг у Києві</span> – чистота, якій ви можете довіряти
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Ми прибираємо, ви відпочиваєте. Гарантія якості, перевірені клінери та еко-засоби. 
            Розрахуйте вартість за 1 хвилину.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-primary px-10 py-4 text-lg font-bold text-white shadow-lg hover:bg-primary/90 transition-all">
              Розрахувати вартість
            </button>
            <button className="rounded-full bg-white border-2 border-slate-200 px-10 py-4 text-lg font-bold hover:bg-slate-50 transition-all">
              Наші послуги
            </button>
          </div>
          <div className="mt-12 flex items-center gap-8 text-sm text-slate-500">
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> 5000+ задоволених клієнтів</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> Власна техніка Karcher</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">Послуги клінінгової компанії</h2>
            <p className="mt-4 text-slate-600">Ми надаємо повний спектр послуг для вашого комфорту.</p>
          </div>
          <Link href="/posluhy" className="hidden font-semibold text-primary items-center gap-1 md:flex hover:underline">
            Всі послуги <ArrowRight size={18} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div key={i} className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <Sparkles className="mb-6 text-primary" size={32} />
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-6 border-t pt-6 font-bold text-primary">{s.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold">Повна матеріальна відповідальність</h3>
              <p className="mt-4 text-slate-400">Ми гарантуємо цілісність вашого майна під час прибирання.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold">Пунктуальність та швидкість</h3>
              <p className="mt-4 text-slate-400">Клінер приїде вчасно та закінчить роботу у встановлений термін.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-bold">Професійне обладнання</h3>
              <p className="mt-4 text-slate-400">Використовуємо лише професійну хімію та техніку Karcher.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mb-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-white md:px-20 md:py-24">
          <h2 className="text-3xl font-bold md:text-5xl">Готові до ідеальної чистоти?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Залиште заявку сьогодні та отримайте знижку -10% на перше замовлення генерального прибирання.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <input type="tel" placeholder="+38 (0__) ___ __ __" className="w-full max-w-sm rounded-full px-6 py-4 text-dark outline-none" />
            <button className="w-full max-w-sm rounded-full bg-dark px-10 py-4 font-bold hover:bg-black transition-all">
              Отримати консультацію
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}