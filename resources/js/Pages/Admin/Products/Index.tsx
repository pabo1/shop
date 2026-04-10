import AdminLayout from '@/Components/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Product } from '@/types/shop';
import { Currency } from '@/Components/ShopSections';

export default function AdminProductsIndex({ products }: { products: Product[] }) {
    const destroyProduct = (product: Product) => {
        if (confirm(`Удалить товар \"${product.name}\"?`)) {
            router.delete(route('admin.products.destroy', product.id));
        }
    };

    return (
        <AdminLayout
            title="Товары"
            subtitle="Управляйте товарами каталога, ценами, остатками и размещением на витрине в одном разделе."
        >
            <Head title="Товары" />

            <div className="mb-6 flex justify-end">
                <Link
                    href={route('admin.products.create')}
                    className="rounded-full bg-[color:var(--shop-accent)] px-5 py-3 text-sm font-medium text-white"
                >
                    Добавить товар
                </Link>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-slate-800">
                <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
                    <thead className="bg-slate-900/80 text-slate-400">
                        <tr>
                            <th className="px-5 py-4 font-medium">Товар</th>
                            <th className="px-5 py-4 font-medium">Категория</th>
                            <th className="px-5 py-4 font-medium">Цена</th>
                            <th className="px-5 py-4 font-medium">Остаток</th>
                            <th className="px-5 py-4 font-medium">Статус</th>
                            <th className="px-5 py-4 font-medium">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 bg-slate-950/40">
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="px-5 py-4">
                                    <p className="font-medium text-white">{product.name}</p>
                                    <p className="text-slate-400">{product.sku}</p>
                                </td>
                                <td className="px-5 py-4 text-slate-300">{product.category?.name}</td>
                                <td className="px-5 py-4 text-slate-300">
                                    <Currency amount={product.price} currency={product.currency} />
                                </td>
                                <td className="px-5 py-4 text-slate-300">{product.stock}</td>
                                <td className="px-5 py-4 text-slate-300">
                                    {product.is_active ? 'Активен' : 'Черновик'}
                                    {product.is_featured ? ' / Рекомендуемый' : ''}
                                </td>
                                <td className="px-5 py-4">
                                    <div className="flex flex-wrap gap-3">
                                        <Link href={route('admin.products.edit', product.id)} className="text-sky-300 hover:text-sky-200">
                                            Изменить
                                        </Link>
                                        <button type="button" onClick={() => destroyProduct(product)} className="text-rose-300 hover:text-rose-200">
                                            Удалить
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}

