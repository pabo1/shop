export interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    hero_title?: string | null;
    hero_text?: string | null;
    is_active: boolean;
    sort_order: number;
    products_count?: number;
}

export interface Product {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    sku: string;
    excerpt?: string | null;
    description?: string | null;
    price: string;
    old_price?: string | null;
    currency: string;
    cover_image?: string | null;
    gallery?: string[] | null;
    is_featured: boolean;
    is_active: boolean;
    stock: number;
    category?: Category;
}

export interface Article {
    id: number;
    title: string;
    slug: string;
    type: 'blog' | 'news';
    excerpt?: string | null;
    content?: string | null;
    cover_image?: string | null;
    published_at?: string | null;
    is_published: boolean;
}

export interface ContentBlock {
    id: number;
    title: string;
    slug: string;
    subtitle?: string | null;
    content?: string | null;
    cta_label?: string | null;
    cta_link?: string | null;
    image?: string | null;
    placement: string;
    is_active: boolean;
    sort_order: number;
}

export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}
