import AdminLayout from '@/Components/AdminLayout';
import { AdminCheckbox, AdminField, AdminFormActions, AdminInput, AdminSelect, AdminTextarea } from '@/Components/AdminForm';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { ContentBlock } from '@/types/shop';

interface BlockFormData {
    title: string;
    slug: string;
    subtitle: string;
    content: string;
    cta_label: string;
    cta_link: string;
    image: string;
    placement: string;
    sort_order: string;
    is_active: boolean;
}

export default function AdminBlockForm({ block }: { block: ContentBlock | null }) {
    const isEditing = Boolean(block);
    const { data, setData, post, put, processing, errors } = useForm<BlockFormData>({
        title: block?.title ?? '',
        slug: block?.slug ?? '',
        subtitle: block?.subtitle ?? '',
        content: block?.content ?? '',
        cta_label: block?.cta_label ?? '',
        cta_link: block?.cta_link ?? '',
        image: block?.image ?? '',
        placement: block?.placement ?? 'feature',
        sort_order: block ? String(block.sort_order) : '0',
        is_active: block?.is_active ?? true,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && block) {
            put(route('admin.blocks.update', block.id));
            return;
        }

        post(route('admin.blocks.store'));
    };

    return (
        <AdminLayout
            title={isEditing ? 'Редактирование инфоблока' : 'Создание инфоблока'}
            subtitle="Переиспользуемые блоки помогают управлять акциями, баннерами и сервисными секциями на главной странице."
        >
            <Head title={isEditing ? 'Редактирование инфоблока' : 'Создание инфоблока'} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                    <AdminField label="Заголовок" error={errors.title}>
                        <AdminInput value={data.title} onChange={(event) => setData('title', event.target.value)} />
                    </AdminField>

                    <AdminField label="Размещение" error={errors.placement}>
                        <AdminSelect value={data.placement} onChange={(event) => setData('placement', event.target.value)}>
                            <option value="hero">Hero</option>
                            <option value="feature">Feature</option>
                            <option value="promo">Promo</option>
                        </AdminSelect>
                    </AdminField>

                    <AdminField label="Slug" error={errors.slug} hint="Оставьте пустым, чтобы сгенерировать из заголовка.">
                        <AdminInput value={data.slug} onChange={(event) => setData('slug', event.target.value)} />
                    </AdminField>

                    <AdminField label="Порядок сортировки" error={errors.sort_order}>
                        <AdminInput type="number" min="0" value={data.sort_order} onChange={(event) => setData('sort_order', event.target.value)} />
                    </AdminField>

                    <AdminField label="Подзаголовок" error={errors.subtitle}>
                        <AdminInput value={data.subtitle} onChange={(event) => setData('subtitle', event.target.value)} />
                    </AdminField>

                    <AdminField label="URL изображения" error={errors.image}>
                        <AdminInput value={data.image} onChange={(event) => setData('image', event.target.value)} />
                    </AdminField>

                    <AdminField label="Текст кнопки" error={errors.cta_label}>
                        <AdminInput value={data.cta_label} onChange={(event) => setData('cta_label', event.target.value)} />
                    </AdminField>

                    <AdminField label="Ссылка кнопки" error={errors.cta_link}>
                        <AdminInput value={data.cta_link} onChange={(event) => setData('cta_link', event.target.value)} />
                    </AdminField>
                </div>

                <AdminField label="Содержимое" error={errors.content}>
                    <AdminTextarea value={data.content} onChange={(event) => setData('content', event.target.value)} className="min-h-40" />
                </AdminField>

                <AdminCheckbox label="Показывать на витрине" checked={data.is_active} onChange={(checked) => setData('is_active', checked)} />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
                    <Link href={route('admin.blocks.index')} className="text-sm text-slate-400 hover:text-white">
                        Назад к инфоблокам
                    </Link>
                    <AdminFormActions processing={processing} submitLabel={isEditing ? 'Сохранить блок' : 'Создать блок'} />
                </div>
            </form>
        </AdminLayout>
    );
}

