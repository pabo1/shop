import { Article, Category, ContentBlock, Paginated, Product } from '@/types/shop';
import { Link } from '@inertiajs/react';

function articleTypeLabel(type: Article['type']) {
    return type === 'blog' ? 'Блог' : 'Новости';
}

export function Currency({ amount, currency }: { amount: string | number; currency: string }) {
    return (
        <span>
            {new Intl.NumberFormat('ru-RU', {
                style: 'currency',
                currency,
                maximumFractionDigits: 0,
            }).format(Number(amount))}
        </span>
    );
}

export function ProductCard({ product }: { product: Product }) {
    return (
        <article className="overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-sm">
            {product.cover_image && (
                <img src={product.cover_image} alt={product.name} className="h-64 w-full object-cover" />
            )}
            <div className="space-y-4 p-5">
                <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{product.category?.name ?? 'Коллекция'}</p>
                    <h3 className="text-2xl font-semibold text-slate-950">{product.name}</h3>
                    <p className="text-sm text-slate-500">{product.excerpt}</p>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-slate-950">
                            <Currency amount={product.price} currency={product.currency} />
                        </span>
                        {product.old_price && (
                            <span className="text-sm text-slate-400 line-through">
                                <Currency amount={product.old_price} currency={product.currency} />
                            </span>
                        )}
                    </div>
                    <Link href={route('catalog.show', product.slug)} className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
                        Открыть
                    </Link>
                </div>
            </div>
        </article>
    );
}

export function CategoryPills({ categories }: { categories: Category[] }) {
    return (
        <div className="flex flex-wrap gap-3">
            <Link href={route('catalog.index')} className="rounded-full border border-stone-300 px-4 py-2 text-sm text-slate-700">
                Все категории
            </Link>
            {categories.map((category) => (
                <Link
                    key={category.id}
                    href={route('catalog.category', category.slug)}
                    className="rounded-full border border-stone-300 px-4 py-2 text-sm text-slate-700"
                >
                    {category.name}
                </Link>
            ))}
        </div>
    );
}

export function ArticleCard({ article }: { article: Article }) {
    return (
        <article className="overflow-hidden rounded-[28px] border border-stone-200 bg-white">
            {article.cover_image && (
                <img src={article.cover_image} alt={article.title} className="h-56 w-full object-cover" />
            )}
            <div className="space-y-4 p-5">
                <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{articleTypeLabel(article.type)}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">{article.title}</h3>
                    <p className="mt-3 text-sm text-slate-500">{article.excerpt}</p>
                </div>
                <Link href={route(`${article.type}.show`, article.slug)} className="inline-flex rounded-full bg-stone-200 px-4 py-2 text-sm text-slate-900">
                    Читать
                </Link>
            </div>
        </article>
    );
}

export function HeroBlocks({ blocks }: { blocks: ContentBlock[] }) {
    return (
        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[1.7fr_0.85fr]">
            {blocks.map((block, index) => (
                <div
                    key={block.id}
                    className={index === 0 ? 'rounded-[36px] bg-[linear-gradient(135deg,#13212c_0%,#31404c_60%,#c96f3b_100%)] p-8 text-white lg:col-span-2 lg:min-h-[26rem] lg:p-14' : 'rounded-[36px] border border-stone-200 bg-[color:var(--shop-panel)] p-8'}
                >
                    <p className={index === 0 ? 'text-sm uppercase tracking-[0.28em] text-white/70' : 'text-sm uppercase tracking-[0.28em] text-[color:var(--shop-accent)]'}>
                        {block.subtitle}
                    </p>
                    <h1 className={index === 0 ? 'mt-6 max-w-2xl text-5xl font-semibold leading-tight lg:text-6xl' : 'mt-6 text-3xl font-semibold text-slate-950'}>
                        {block.title}
                    </h1>
                    <p className={index === 0 ? 'mt-6 max-w-2xl text-lg leading-8 text-white/75' : 'mt-4 text-base text-slate-600'}>
                        {block.content}
                    </p>
                    {block.cta_label && block.cta_link && (
                        <Link
                            href={block.cta_link}
                            className={index === 0 ? 'mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950' : 'mt-8 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white'}
                        >
                            {block.cta_label}
                        </Link>
                    )}
                </div>
            ))}
        </section>
    );
}

export function Pagination<T>({ items }: { items: Paginated<T> }) {
    return (
        <div className="flex flex-wrap gap-2">
            {items.links.map((link, index) => (
                <span key={`${link.label}-${index}`}>
                    {link.url ? (
                        <Link
                            href={link.url}
                            className={`inline-flex rounded-full px-4 py-2 text-sm ${link.active ? 'bg-slate-900 text-white' : 'border border-stone-300 text-slate-700'}`}
                            preserveScroll
                        >
                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                        </Link>
                    ) : (
                        <span className="inline-flex rounded-full border border-stone-200 px-4 py-2 text-sm text-slate-300">
                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                        </span>
                    )}
                </span>
            ))}
        </div>
    );
}




