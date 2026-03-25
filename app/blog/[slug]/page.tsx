export default function BlogPost({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-20">
      <article>
        <header className="mb-10">
          <span className="text-sm font-semibold text-primary">Поради експертів</span>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Як зробити ваш дім ідеально чистим</h1>
          <div className="mt-6 text-slate-500">Час читання: 5 хв • Дата: 15 Травня, 2024</div>
        </header>
        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed">
          <p className="mb-6">В сучасному ритмі життя Києва, часу на самостійне прибирання залишається все менше. Професійний клінінг стає не розкішшю, а необхідністю для підтримки здоров'я та комфорту.</p>
          <h2 className="mt-10 mb-4 text-2xl font-bold text-dark">Чому професійний клінінг краще?</h2>
          <p className="mb-6 text-slate-600">Багато хто вважає, що самостійне прибирання нічим не поступається професійному. Однак, клінери використовують спеціалізоване обладнання та хімію, яка недоступна у звичайних магазинах.</p>
          <ul className="list-disc pl-6 space-y-4 mb-10">
            <li>Використання парогенераторів для дезінфекції.</li>
            <li>Професійні пилососи з HEPA-фільтрами.</li>
            <li>Видалення складних плям без пошкодження поверхонь.</li>
          </ul>
          <div className="rounded-2xl bg-slate-50 p-8 border-l-4 border-primary">
             <strong>Цікавий факт:</strong> Професійне прибирання видаляє до 99% бактерій та алергенів, з якими не справляється звичайний пилосос.
          </div>
        </div>
      </article>
    </div>
  );
}