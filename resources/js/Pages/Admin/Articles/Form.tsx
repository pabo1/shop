import AdminLayout from '@/Components/AdminLayout';
import { AdminCheckbox, AdminField, AdminFormActions, AdminInput, AdminSelect, AdminTextarea } from '@/Components/AdminForm';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Article } from '@/types/shop';

interface ArticleFormData {
    title: string;
    slug: string;
    type: 'blog' | 'news';
    excerpt: string;
    content: string;
    cover_image: string;
    published_at: string;
    is_published: boolean;
}

export default function AdminArticleForm({ article }: { article: Article | null }) {
    const isEditing = Boolean(article);
    const { data, setData, post, put, processing, errors } = useForm<ArticleFormData>({
        title: article?.title ?? '',
        slug: article?.slug ?? '',
        type: article?.type ?? 'blog',
        excerpt: article?.excerpt ?? '',
        content: article?.content ?? '',
        cover_image: article?.cover_image ?? '',
        published_at: article?.published_at ? article.published_at.slice(0, 16) : '',
        is_published: article?.is_published ?? true,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && article) {
            put(route('admin.articles.update', article.id));
            return;
        }

        post(route('admin.articles.store'));
    };

    return (
        <AdminLayout
            title={isEditing ? 'Редактирование материала' : 'Создание материала'}
            subtitle="Используйте одну модель контента для блога, новостей, запусков коллекций и экспертных статей."
        >
            <Head title={isEditing ? 'Редактирование материала' : 'Создание материала'} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                    <AdminField label="Заголовок" error={errors.title}>
                        <AdminInput value={data.title} onChange={(event) => setData('title', event.target.value)} />
                    </AdminField>

                    <AdminField label="Тип" error={errors.type}>
                        <AdminSelect value={data.type} onChange={(event) => setData('type', event.target.value as 'blog' | 'news')}>
                            <option value="blog">Блог</option>
                            <option value="news">Новости</option>
                        </AdminSelect>
                    </AdminField>

                    <AdminField label="Slug" error={errors.slug} hint="Оставьте пустым, чтобы сгенерировать из заголовка.">
                        <AdminInput value={data.slug} onChange={(event) => setData('slug', event.target.value)} />
                    </AdminField>

                    <AdminField label="Дата публикации" error={errors.published_at}>
                        <AdminInput type="datetime-local" value={data.published_at} onChange={(event) => setData('published_at', event.target.value)} />
                    </AdminField>
                </div>

                <AdminField label="Краткое описание" error={errors.excerpt}>
                    <AdminInput value={data.excerpt} onChange={(event) => setData('excerpt', event.target.value)} />
                </AdminField>

                <AdminField label="Содержимое" error={errors.content}>
                    <AdminTextarea value={data.content} onChange={(event) => setData('content', event.target.value)} className="min-h-48" />
                </AdminField>

                <AdminField label="URL обложки" error={errors.cover_image}>
                    <AdminInput value={data.cover_image} onChange={(event) => setData('cover_image', event.target.value)} />
                </AdminField>

                <AdminCheckbox label="Опубликовать" checked={data.is_published} onChange={(checked) => setData('is_published', checked)} />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
                    <Link href={route('admin.articles.index')} className="text-sm text-slate-400 hover:text-white">
                        Назад к материалам
                    </Link>
                    <AdminFormActions processing={processing} submitLabel={isEditing ? 'Сохранить материал' : 'Создать материал'} />
                </div>
            </form>
        </AdminLayout>
    );
}

