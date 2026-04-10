import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

const links = [
    { href: '/admin', label: 'Overview' },
    { href: '/admin/products', label: 'Products' },
    { href: '/admin/categories', label: 'Categories' },
    { href: '/admin/articles', label: 'Blog & News' },
    { href: '/admin/blocks', label: 'Info Blocks' },
];

export default function AdminLayout({
    title,
    subtitle,
    children,
}: PropsWithChildren<{ title: string; subtitle: string }>) {
    const { auth, flash } = usePage<PageProps>().props;
    const { url } = usePage();

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
                <aside className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-5">
                    <Link href="/" className="block text-2xl font-semibold text-white">
                        Atelier Admin
                    </Link>
                    <p className="mt-2 text-sm text-slate-400">{auth.user?.name}</p>

                    <nav className="mt-8 space-y-2">
                        {links.map((link) => {
                            const isActive = url === link.href || url.startsWith(`${link.href}/`);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`block rounded-2xl px-4 py-3 text-sm transition ${isActive ? 'bg-slate-100 text-slate-950' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-8 space-y-3 text-sm">
                        <Link href="/" className="block rounded-2xl border border-slate-800 px-4 py-3 text-slate-300">
                            Back to storefront
                        </Link>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="block w-full rounded-2xl bg-[color:var(--shop-accent)] px-4 py-3 text-left text-white"
                        >
                            Log out
                        </Link>
                    </div>
                </aside>

                <section className="rounded-[32px] border border-slate-800 bg-[radial-gradient(circle_at_top,#1e293b_0%,#020617_65%)] p-6 lg:p-10">
                    <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h1 className="text-4xl font-semibold text-white">{title}</h1>
                            <p className="mt-2 max-w-2xl text-sm text-slate-400">{subtitle}</p>
                        </div>
                    </div>

                    {flash.success && (
                        <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                            {flash.success}
                        </div>
                    )}

                    {children}
                </section>
            </div>
        </div>
    );
}
