import AdminLayout from '@/Components/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Category } from '@/types/shop';

export default function AdminCategoriesIndex({ categories }: { categories: Category[] }) {
    const destroyCategory = (category: Category) => {
        if (confirm(`Удалить категорию \"${category.name}\"? Товары внутри неё тоже будут удалены.`)) {
            router.delete(route('admin.categories.destroy', category.id));
        }
    };

    return (
        <AdminLayout
            title="Категории"
            subtitle="Создавайте SEO-страницы разделов каталога с заголовками, описанием и вводным контентом."
        >
            <Head title="Категории" />

            <div className="mb-6 flex justify-end">
                <Link
                    href={route('admin.categories.create')}
                    className="rounded-full bg-[color:var(--shop-accent)] px-5 py-3 text-sm font-medium text-white"
                >
                    Добавить категорию
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {categories.map((category) => (
                    <div key={category.id} className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-6">
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{category.slug}</p>
                        <h2 className="mt-4 text-2xl font-semibold text-white">{category.name}</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-400">{category.description}</p>
                        <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
                            <span>{category.products_count ?? 0} товаров</span>
                            <span>{category.is_active ? 'Активна' : 'Скрыта'}</span>
                        </div>
                        <div className="mt-6 flex gap-4 text-sm">
                            <Link href={route('admin.categories.edit', category.id)} className="text-sky-300 hover:text-sky-200">
                                Изменить
                            </Link>
                            <button type="button" onClick={() => destroyCategory(category)} className="text-rose-300 hover:text-rose-200">
                                Удалить
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}

