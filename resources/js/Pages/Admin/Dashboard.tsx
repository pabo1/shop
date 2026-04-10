import AdminLayout from '@/Components/AdminLayout';
import { Head } from '@inertiajs/react';
import { Article, Product } from '@/types/shop';

export default function AdminDashboard({ stats, recentProducts, recentArticles }: { stats: Record<string, number>; recentProducts: Product[]; recentArticles: Article[]; }) {
    const statItems = [
        ['Products', stats.products],
        ['Categories', stats.categories],
        ['Blog posts', stats.posts],
        ['News posts', stats.news],
        ['Info blocks', stats.contentBlocks],
        ['Admins', stats.admins],
    ];

    return (
        <AdminLayout
            title="Shop control center"
            subtitle="A clean admin entry point for catalog management, editorial work and promotional content."
        >
            <Head title="Admin Dashboard" />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {statItems.map(([label, value]) => (
                    <div key={label} className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-5">
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{label}</p>
                        <p className="mt-4 text-4xl font-semibold text-white">{value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-6">
                    <h2 className="text-2xl font-semibold text-white">Recent products</h2>
                    <div className="mt-5 space-y-4">
                        {recentProducts.map((product) => (
                            <div key={product.id} className="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3">
                                <div>
                                    <p className="font-medium text-white">{product.name}</p>
                                    <p className="text-sm text-slate-400">{product.category?.name}</p>
                                </div>
                                <p className="text-sm text-slate-300">{product.sku}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-6">
                    <h2 className="text-2xl font-semibold text-white">Recent articles</h2>
                    <div className="mt-5 space-y-4">
                        {recentArticles.map((article) => (
                            <div key={article.id} className="rounded-2xl bg-slate-950/60 px-4 py-3">
                                <p className="font-medium text-white">{article.title}</p>
                                <p className="mt-1 text-sm text-slate-400">{article.type}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
