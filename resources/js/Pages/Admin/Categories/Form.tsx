import AdminLayout from '@/Components/AdminLayout';
import { AdminCheckbox, AdminField, AdminFormActions, AdminInput, AdminTextarea } from '@/Components/AdminForm';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Category } from '@/types/shop';

interface CategoryFormData {
    name: string;
    slug: string;
    description: string;
    hero_title: string;
    hero_text: string;
    sort_order: string;
    is_active: boolean;
}

export default function AdminCategoryForm({ category }: { category: Category | null }) {
    const isEditing = Boolean(category);
    const { data, setData, post, put, processing, errors } = useForm<CategoryFormData>({
        name: category?.name ?? '',
        slug: category?.slug ?? '',
        description: category?.description ?? '',
        hero_title: category?.hero_title ?? '',
        hero_text: category?.hero_text ?? '',
        sort_order: category ? String(category.sort_order) : '0',
        is_active: category?.is_active ?? true,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && category) {
            put(route('admin.categories.update', category.id));
            return;
        }

        post(route('admin.categories.store'));
    };

    return (
        <AdminLayout
            title={isEditing ? 'Редактирование категории' : 'Создание категории'}
            subtitle="Категории управляют навигацией, заголовками разделов и структурой витрины магазина."
        >
            <Head title={isEditing ? 'Редактирование категории' : 'Создание категории'} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                    <AdminField label="Название категории" error={errors.name}>
                        <AdminInput value={data.name} onChange={(event) => setData('name', event.target.value)} />
                    </AdminField>

                    <AdminField label="Slug" error={errors.slug} hint="Оставьте пустым, чтобы сгенерировать из названия.">
                        <AdminInput value={data.slug} onChange={(event) => setData('slug', event.target.value)} />
                    </AdminField>

                    <AdminField label="Заголовок баннера" error={errors.hero_title}>
                        <AdminInput value={data.hero_title} onChange={(event) => setData('hero_title', event.target.value)} />
                    </AdminField>

                    <AdminField label="Порядок сортировки" error={errors.sort_order}>
                        <AdminInput type="number" min="0" value={data.sort_order} onChange={(event) => setData('sort_order', event.target.value)} />
                    </AdminField>
                </div>

                <AdminField label="Описание" error={errors.description}>
                    <AdminTextarea value={data.description} onChange={(event) => setData('description', event.target.value)} className="min-h-24" />
                </AdminField>

                <AdminField label="Текст баннера" error={errors.hero_text}>
                    <AdminTextarea value={data.hero_text} onChange={(event) => setData('hero_text', event.target.value)} />
                </AdminField>

                <AdminCheckbox label="Показывать на витрине" checked={data.is_active} onChange={(checked) => setData('is_active', checked)} />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
                    <Link href={route('admin.categories.index')} className="text-sm text-slate-400 hover:text-white">
                        Назад к категориям
                    </Link>
                    <AdminFormActions processing={processing} submitLabel={isEditing ? 'Сохранить категорию' : 'Создать категорию'} />
                </div>
            </form>
        </AdminLayout>
    );
}

