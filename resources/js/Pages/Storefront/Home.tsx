import StorefrontLayout from '@/Components/StorefrontLayout';
import { ArticleCard, HeroBlocks, ProductCard } from '@/Components/ShopSections';
import { Head, Link } from '@inertiajs/react';
import { Article, Category, ContentBlock, Product } from '@/types/shop';

export default function Home({
    heroBlocks,
    featureBlocks,
    categories,
    featuredProducts,
    latestNews,
    latestPosts,
}: {
    heroBlocks: ContentBlock[];
    featureBlocks: ContentBlock[];
    categories: Category[];
    featuredProducts: Product[];
    latestNews: Article[];
    latestPosts: Article[];
}) {
    return (
        <StorefrontLayout>
            <Head title="Atelier Home" />

            <HeroBlocks blocks={heroBlocks} />

            <section className="mx-auto max-w-7xl px-6 py-8">
                <div className="grid gap-5 md:grid-cols-3">
                    {featureBlocks.map((block) => (
                        <div key={block.id} className="rounded-[30px] border border-stone-200 bg-white p-6">
                            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{block.subtitle}</p>
                            <h2 className="mt-4 text-2xl font-semibold text-slate-950">{block.title}</h2>
                            <p className="mt-3 text-sm leading-6 text-slate-500">{block.content}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-8 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Catalog structure</p>
                        <h2 className="mt-3 text-4xl font-semibold text-slate-950">Core categories</h2>
                    </div>
                    <Link href={route('catalog.index')} className="rounded-full border border-stone-300 px-5 py-3 text-sm text-slate-700">
                        Open full catalog
                    </Link>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                    {categories.map((category) => (
                        <Link key={category.id} href={route('catalog.category', category.slug)} className="rounded-[30px] bg-[#13212c] p-6 text-white">
                            <p className="text-sm uppercase tracking-[0.24em] text-white/60">{category.name}</p>
                            <h3 className="mt-4 text-3xl font-semibold">{category.hero_title ?? category.name}</h3>
                            <p className="mt-4 text-sm leading-6 text-white/75">{category.hero_text ?? category.description}</p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-8">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Featured products</p>
                    <h2 className="mt-3 text-4xl font-semibold text-slate-950">What the storefront is ready to sell</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <div className="mb-6 flex items-end justify-between">
                            <div>
                                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Blog</p>
                                <h2 className="mt-3 text-3xl font-semibold text-slate-950">Editorial content</h2>
                            </div>
                            <Link href={route('blog.index')} className="text-sm text-slate-600 underline-offset-4 hover:underline">
                                All posts
                            </Link>
                        </div>
                        <div className="space-y-6">
                            {latestPosts.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="mb-6 flex items-end justify-between">
                            <div>
                                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">News</p>
                                <h2 className="mt-3 text-3xl font-semibold text-slate-950">Project and store updates</h2>
                            </div>
                            <Link href={route('news.index')} className="text-sm text-slate-600 underline-offset-4 hover:underline">
                                All news
                            </Link>
                        </div>
                        <div className="space-y-6">
                            {latestNews.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </StorefrontLayout>
    );
}
