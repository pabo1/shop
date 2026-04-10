import StorefrontLayout from '@/Components/StorefrontLayout';
import { CategoryPills, Pagination, ProductCard } from '@/Components/ShopSections';
import { Head } from '@inertiajs/react';
import { Category, Paginated, Product } from '@/types/shop';

export default function CategoryShow({ category, categories, products }: { category: Category; categories: Category[]; products: Paginated<Product>; }) {
    return (
        <StorefrontLayout>
            <Head title={category.name} />
            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="rounded-[36px] bg-[#13212c] p-8 text-white lg:p-12">
                    <p className="text-sm uppercase tracking-[0.24em] text-white/60">{category.name}</p>
                    <h1 className="mt-4 text-5xl font-semibold">{category.hero_title ?? category.name}</h1>
                    <p className="mt-4 max-w-2xl text-lg text-white/75">{category.hero_text ?? category.description}</p>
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

