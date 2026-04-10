import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

const navItems = [
    { href: '/', label: 'Главная' },
    { href: '/catalog', label: 'Каталог' },
    { href: '/blog', label: 'Блог' },
    { href: '/news', label: 'Новости' },
];

export default function StorefrontLayout({ children }: PropsWithChildren) {
    const { auth, navigation } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-[linear-gradient(180deg,#f8f2e8_0%,#f7f7f4_50%,#ffffff_100%)] text-slate-900">
            <header className="border-b border-[color:var(--shop-line)] bg-[color:var(--shop-panel)]/90 backdrop-blur">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <Link href="/" className="text-2xl font-semibold tracking-tight text-[color:var(--shop-ink)]">
                            Atelier Home
                        </Link>
                        <p className="text-sm text-slate-500">
                            Интернет-магазин с блогом, новостями и удобной админ-панелью
                        </p>
                    </div>

                    <nav className="flex flex-wrap items-center gap-3 text-sm font-medium">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-stone-200/70 hover:text-slate-950"
                            >
                                {item.label}
                            </Link>
                        ))}
                        {auth.user ? (
                            <>
                                {navigation.isAdmin && (
                                    <Link
                                        href={route('admin.dashboard')}
                                        className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700"
                                    >
                                        Админка
                                    </Link>
                                )}
                                <Link
                                    href={route('profile.edit')}
                                    className="rounded-full border border-stone-300 px-4 py-2 text-slate-700"
                                >
                                    {auth.user.name}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-full border border-stone-300 px-4 py-2 text-slate-700"
                                >
                                    Войти
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-full bg-[color:var(--shop-accent)] px-4 py-2 text-white"
                                >
                                    Регистрация
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <footer className="border-t border-[color:var(--shop-line)] bg-[color:var(--shop-panel)]">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between">
                    <p>Atelier Home — готовая основа современного интернет-магазина.</p>
                    <p>Каталог, инфоблоки, блог, новости и админ-панель уже подготовлены к развитию.</p>
                </div>
            </footer>
        </div>
    );
}


