import AdminLayout from '@/Components/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { ContentBlock } from '@/types/shop';

export default function AdminBlocksIndex({ blocks }: { blocks: ContentBlock[] }) {
    const destroyBlock = (block: ContentBlock) => {
        if (confirm(`Delete info block \"${block.title}\"?`)) {
            router.delete(route('admin.blocks.destroy', block.id));
        }
    };

    return (
        <AdminLayout
            title="Info Blocks"
            subtitle="Homepage promos, service snippets and seasonal campaigns all live here as reusable content blocks."
        >
            <Head title="Admin Blocks" />

            <div className="mb-6 flex justify-end">
                <Link
                    href={route('admin.blocks.create')}
                    className="rounded-full bg-[color:var(--shop-accent)] px-5 py-3 text-sm font-medium text-white"
                >
                    Add block
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {blocks.map((block) => (
                    <div key={block.id} className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-6">
                        <div className="flex items-center justify-between">
                            <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shop-accent)]">{block.placement}</p>
                            <span className="text-sm text-slate-300">{block.is_active ? 'Active' : 'Hidden'}</span>
                        </div>
                        <h2 className="mt-4 text-2xl font-semibold text-white">{block.title}</h2>
                        <p className="mt-2 text-sm text-slate-400">{block.subtitle}</p>
                        <p className="mt-4 text-sm leading-6 text-slate-400">{block.content}</p>
                        <div className="mt-6 flex gap-4 text-sm">
                            <Link href={route('admin.blocks.edit', block.id)} className="text-sky-300 hover:text-sky-200">
                                Edit
                            </Link>
                            <button type="button" onClick={() => destroyBlock(block)} className="text-rose-300 hover:text-rose-200">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
