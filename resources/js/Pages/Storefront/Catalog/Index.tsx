import StorefrontLayout from '@/Components/StorefrontLayout';
import { CategoryPills, Pagination, ProductCard } from '@/Components/ShopSections';
import { Head } from '@inertiajs/react';
import { Category, Paginated, Product } from '@/types/shop';

export default function CatalogIndex({ categories, products }: { categories: Category[]; products: Paginated<Product>; }) {
    return (
        <StorefrontLayout>
            <Head title="Catalog" />
            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="max-w-3xl">
                    <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">Catalog</p>
                    <h1 className="mt-4 text-5xl font-semibold text-slate-950">A flexible product catalog for a serious Laravel shop</h1>
                    <p className="mt-4 text-lg text-slate-500">Categories, featured products, pricing, slugs and inventory are already separated into domain tables.</p>
                </div>
                <div className="mt-8">
                    <CategoryPills categories={categories} />
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {products.data.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="mt-10">
                    <Pagination items={products} />
                </div>
            </section>
        </StorefrontLayout>
    );
}
