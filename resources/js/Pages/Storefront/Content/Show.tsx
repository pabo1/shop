import StorefrontLayout from '@/Components/StorefrontLayout';
import { ArticleCard } from '@/Components/ShopSections';
import { Head } from '@inertiajs/react';
import { Article } from '@/types/shop';

export default function ContentShow({ type, article, relatedArticles }: { type: 'blog' | 'news'; article: Article; relatedArticles: Article[]; }) {
    const typeLabel = type === 'blog' ? 'Блог' : 'Новости';
    const moreLabel = type === 'blog' ? 'Другие статьи' : 'Другие новости';

    return (
        <StorefrontLayout>
            <Head title={article.title} />
            <article className="mx-auto max-w-4xl px-6 py-12">
                <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{typeLabel}</p>
                <h1 className="mt-4 text-5xl font-semibold text-slate-950">{article.title}</h1>
                <p className="mt-4 text-lg text-slate-500">{article.excerpt}</p>
                {article.cover_image && <img src={article.cover_image} alt={article.title} className="mt-8 h-[420px] w-full rounded-[36px] object-cover" />}
                <div className="prose prose-lg mt-8 max-w-none text-slate-600">
                    <p>{article.content}</p>
                </div>
            </article>

            <section className="mx-auto max-w-7xl px-6 pb-12">
                <div className="mb-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{moreLabel}</p>
                    <h2 className="mt-3 text-3xl font-semibold text-slate-950">Продолжайте знакомство с материалами</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {relatedArticles.map((relatedArticle) => (
                        <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                    ))}
                </div>
            </section>
        </StorefrontLayout>
    );
}

