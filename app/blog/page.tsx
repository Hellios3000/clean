import Link from 'next/link';

const posts = [
  { slug: 'yak-vybraty-klininhovu-kompaniiu', title: 'Як вибрати клінінгову компанію в Києві?', excerpt: 'На що звернути увагу при виборі сервісу: ціни, відгуки, гарантії.', date: '15.05.2024' },
  { slug: 'mify-pro-klininh', title: 'Топ 10 міфів про професійний клінінг', excerpt: 'Розвінчуємо популярні стереотипи про клінінгові послуги.', date: '10.05.2024' },
  { slug: 'yak-vyvesty-pliamu-vid-kavy', title: 'Як самостійно вивести пляму від кави', excerpt: 'Дієві поради для швидкого видалення забруднень.', date: '01.05.2024' }
];

export default function BlogIndex() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold">Блог та корисні поради</h1>
      <p className="mt-4 text-slate-600">Все про чистоту, догляд за меблями та лайфхаки для дому.</p>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
            <div className="aspect-video w-full rounded-xl bg-slate-100 transition-colors group-hover:bg-slate-200"></div>
            <div className="mt-6">
              <span className="text-sm text-slate-400">{post.date}</span>
              <h3 className="mt-2 text-xl font-bold group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="mt-3 text-slate-600 line-clamp-2">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}