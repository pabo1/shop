import AdminLayout from '@/Components/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Article } from '@/types/shop';

export default function AdminArticlesIndex({ articles }: { articles: Article[] }) {
    const destroyArticle = (article: Article) => {
        if (confirm(`Delete article \"${article.title}\"?`)) {
            router.delete(route('admin.articles.destroy', article.id));
        }
    };

    return (
        <AdminLayout
            title="Blog and News"
            subtitle="Keep editorial content, updates and release announcements inside the same Laravel admin panel."
        >
            <Head title="Admin Articles" />

            <div className="mb-6 flex justify-end">
                <Link
                    href={route('admin.articles.create')}
                    className="rounded-full bg-[color:var(--shop-accent)] px-5 py-3 text-sm font-medium text-white"
                >
                    Add article
                </Link>
            </div>

            <div className="space-y-4">
                {articles.map((article) => (
                    <div key={article.id} className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-6">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{article.type}</p>
                                <h2 className="mt-3 text-2xl font-semibold text-white">{article.title}</h2>
                                <p className="mt-3 text-sm text-slate-400">{article.excerpt}</p>
                            </div>
                            <div className="text-sm text-slate-300">{article.is_published ? 'Published' : 'Draft'}</div>
                        </div>
                        <div className="mt-6 flex gap-4 text-sm">
                            <Link href={route('admin.articles.edit', article.id)} className="text-sky-300 hover:text-sky-200">
                                Edit
                            </Link>
                            <button type="button" onClick={() => destroyArticle(article)} className="text-rose-300 hover:text-rose-200">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
