import AdminLayout from '@/Components/AdminLayout';
import { AdminCheckbox, AdminField, AdminFormActions, AdminInput, AdminSelect, AdminTextarea } from '@/Components/AdminForm';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Category, Product } from '@/types/shop';

interface ProductFormData {
    category_id: string;
    name: string;
    slug: string;
    sku: string;
    excerpt: string;
    description: string;
    price: string;
    old_price: string;
    currency: string;
    cover_image: string;
    gallery: string;
    stock: string;
    is_featured: boolean;
    is_active: boolean;
}

export default function AdminProductForm({
    product,
    categories,
}: {
    product: Product | null;
    categories: Category[];
}) {
    const isEditing = Boolean(product);
    const { data, setData, post, put, processing, errors } = useForm<ProductFormData>({
        category_id: product?.category_id ? String(product.category_id) : categories[0] ? String(categories[0].id) : '',
        name: product?.name ?? '',
        slug: product?.slug ?? '',
        sku: product?.sku ?? '',
        excerpt: product?.excerpt ?? '',
        description: product?.description ?? '',
        price: product?.price ? String(product.price) : '',
        old_price: product?.old_price ? String(product.old_price) : '',
        currency: product?.currency ?? 'USD',
        cover_image: product?.cover_image ?? '',
        gallery: product?.gallery?.join('\n') ?? '',
        stock: product?.stock ? String(product.stock) : '0',
        is_featured: product?.is_featured ?? false,
        is_active: product?.is_active ?? true,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && product) {
            put(route('admin.products.update', product.id));
            return;
        }

        post(route('admin.products.store'));
    };

    return (
        <AdminLayout
            title={isEditing ? 'Редактирование товара' : 'Создание товара'}
            subtitle="Товары формируют каталог, страницы категорий и подборки на главной странице."
        >
            <Head title={isEditing ? 'Редактирование товара' : 'Создание товара'} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                    <AdminField label="Название товара" error={errors.name}>
                        <AdminInput value={data.name} onChange={(event) => setData('name', event.target.value)} />
                    </AdminField>

                    <AdminField label="Категория" error={errors.category_id}>
                        <AdminSelect value={data.category_id} onChange={(event) => setData('category_id', event.target.value)}>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </AdminSelect>
                    </AdminField>

                    <AdminField label="Slug" error={errors.slug} hint="Оставьте пустым, чтобы сгенерировать из названия.">
                        <AdminInput value={data.slug} onChange={(event) => setData('slug', event.target.value)} />
                    </AdminField>

                    <AdminField label="Артикул" error={errors.sku}>
                        <AdminInput value={data.sku} onChange={(event) => setData('sku', event.target.value)} />
                    </AdminField>

                    <AdminField label="Цена" error={errors.price}>
                        <AdminInput type="number" step="0.01" min="0" value={data.price} onChange={(event) => setData('price', event.target.value)} />
                    </AdminField>

                    <AdminField label="Старая цена" error={errors.old_price}>
                        <AdminInput type="number" step="0.01" min="0" value={data.old_price} onChange={(event) => setData('old_price', event.target.value)} />
                    </AdminField>

                    <AdminField label="Валюта" error={errors.currency}>
                        <AdminInput maxLength={3} value={data.currency} onChange={(event) => setData('currency', event.target.value.toUpperCase())} />
                    </AdminField>

                    <AdminField label="Остаток" error={errors.stock}>
                        <AdminInput type="number" min="0" value={data.stock} onChange={(event) => setData('stock', event.target.value)} />
                    </AdminField>
                </div>

                <AdminField label="Краткое описание" error={errors.excerpt}>
                    <AdminInput value={data.excerpt} onChange={(event) => setData('excerpt', event.target.value)} />
                </AdminField>

                <AdminField label="Описание" error={errors.description}>
                    <AdminTextarea value={data.description} onChange={(event) => setData('description', event.target.value)} />
                </AdminField>

                <div className="grid gap-6 lg:grid-cols-2">
                    <AdminField label="URL обложки" error={errors.cover_image}>
                        <AdminInput value={data.cover_image} onChange={(event) => setData('cover_image', event.target.value)} />
                    </AdminField>

                    <AdminField label="URL галереи" error={errors.gallery} hint="Один URL на строку или список через запятую.">
                        <AdminTextarea value={data.gallery} onChange={(event) => setData('gallery', event.target.value)} className="min-h-24" />
                    </AdminField>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <AdminCheckbox label="Показывать в рекомендациях" checked={data.is_featured} onChange={(checked) => setData('is_featured', checked)} />
                    <AdminCheckbox label="Показывать в каталоге" checked={data.is_active} onChange={(checked) => setData('is_active', checked)} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
                    <Link href={route('admin.products.index')} className="text-sm text-slate-400 hover:text-white">
                        Назад к товарам
                    </Link>
                    <AdminFormActions processing={processing} submitLabel={isEditing ? 'Сохранить товар' : 'Создать товар'} />
                </div>
            </form>
        </AdminLayout>
    );
}

