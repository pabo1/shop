import StorefrontLayout from '@/Components/StorefrontLayout';
import { Currency, ProductCard } from '@/Components/ShopSections';
import { Head } from '@inertiajs/react';
import { Product } from '@/types/shop';

export default function ProductShow({ product, relatedProducts }: { product: Product; relatedProducts: Product[]; }) {
    return (
        <StorefrontLayout>
            <Head title={product.name} />
            <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    {product.cover_image && <img src={product.cover_image} alt={product.name} className="h-[520px] w-full rounded-[36px] object-cover" />}
                </div>
                <div className="rounded-[36px] border border-stone-200 bg-white p-8">
                    <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{product.category?.name}</p>
                    <h1 className="mt-4 text-5xl font-semibold text-slate-950">{product.name}</h1>
                    <p className="mt-5 text-lg text-slate-500">{product.description}</p>
                    <div className="mt-8 flex items-center gap-4">
                        <span className="text-3xl font-semibold text-slate-950"><Currency amount={product.price} currency={product.currency} /></span>
                        {product.old_price && <span className="text-lg text-slate-400 line-through"><Currency amount={product.old_price} currency={product.currency} /></span>}
                    </div>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-3xl bg-stone-100 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Артикул</p>
                            <p className="mt-2 text-lg font-semibold text-slate-950">{product.sku}</p>
                        </div>
                        <div className="rounded-3xl bg-stone-100 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Остаток</p>
                            <p className="mt-2 text-lg font-semibold text-slate-950">{product.stock} шт.</p>
                        </div>
                    </div>
                    <button className="mt-8 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white">Добавить в корзину позже</button>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-12">
                <div className="mb-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Похожие товары</p>
                    <h2 className="mt-3 text-3xl font-semibold text-slate-950">Та же коллекция, похожее настроение</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {relatedProducts.map((relatedProduct) => (
                        <ProductCard key={relatedProduct.id} product={relatedProduct} />
                    ))}
                </div>
            </section>
        </StorefrontLayout>
    );
}

