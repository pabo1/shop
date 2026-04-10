import StorefrontLayout from '@/Components/StorefrontLayout';
import { ArticleCard, Pagination } from '@/Components/ShopSections';
import { Head } from '@inertiajs/react';
import { Article, Paginated } from '@/types/shop';

export default function ContentIndex({ type, articles }: { type: 'blog' | 'news'; articles: Paginated<Article>; }) {
    const title = type === 'blog' ? 'Блог' : 'Новости';
    const heading = type === 'blog' ? 'Раздел блога для вашего интернет-магазина' : 'Раздел новостей для вашего интернет-магазина';
    const subtitle = type === 'blog' ? 'Редакционные материалы для SEO, экспертности и более осознанного выбора товаров.' : 'Анонсы магазина, запуски коллекций и важные операционные обновления.';

    return (
        <StorefrontLayout>
            <Head title={title} />
            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="max-w-3xl">
                    <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{title}</p>
                    <h1 className="mt-4 text-5xl font-semibold text-slate-950">{heading}</h1>
                    <p className="mt-4 text-lg text-slate-500">{subtitle}</p>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {articles.data.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
                <div className="mt-10">
                    <Pagination items={articles} />
                </div>
            </section>
        </StorefrontLayout>
    );
}

