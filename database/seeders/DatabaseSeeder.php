<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Category;
use App\Models\ContentBlock;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@shop.test'],
            [
                'name' => 'Shop Admin',
                'password' => 'password',
                'is_admin' => true,
                'email_verified_at' => now(),
            ],
        );

        User::query()->updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'is_admin' => false,
                'email_verified_at' => now(),
            ],
        );

        $categories = collect([
            [
                'name' => 'Living',
                'slug' => 'living',
                'description' => 'Furniture and decor for calm, expressive living spaces.',
                'hero_title' => 'Living spaces with character',
                'hero_text' => 'Sofas, storage and accents for apartments, studios and family homes.',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'Bedroom',
                'slug' => 'bedroom',
                'description' => 'Soft textiles, beds and bedside essentials.',
                'hero_title' => 'Bedrooms designed for rest',
                'hero_text' => 'Build layered comfort with tactile materials and practical details.',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'Workspace',
                'slug' => 'workspace',
                'description' => 'Functional furniture and accessories for hybrid work.',
                'hero_title' => 'Focused work, better flow',
                'hero_text' => 'Desks, chairs and organizers that support everyday productivity.',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ])->map(fn (array $category) => Category::query()->updateOrCreate(['slug' => $category['slug']], $category));

        foreach ([
            [
                'title' => 'Modern furniture for real homes',
                'slug' => 'hero-design',
                'subtitle' => 'Online store on Laravel',
                'content' => 'Catalog, blog, news, promo blocks and a dedicated admin panel in one system.',
                'cta_label' => 'Explore catalog',
                'cta_link' => '/catalog',
                'placement' => 'hero',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'A storefront and CMS your team can grow',
                'slug' => 'hero-admin',
                'subtitle' => 'Flexible content blocks',
                'content' => 'Use content blocks for campaigns, announcements, seasonal offers and landing-page sections.',
                'cta_label' => 'Open admin panel',
                'cta_link' => '/admin',
                'placement' => 'hero',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Fast delivery',
                'slug' => 'delivery',
                'subtitle' => 'Across the city and beyond',
                'content' => 'Flexible shipping options, pickup and home delivery scheduling.',
                'placement' => 'feature',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Interior consulting',
                'slug' => 'consulting',
                'subtitle' => 'For apartments and houses',
                'content' => 'Use blog, news and product storytelling to support more confident purchases.',
                'placement' => 'feature',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'CMS-ready content',
                'slug' => 'cms',
                'subtitle' => 'Blog, news and promos',
                'content' => 'Keep product launches, editorial content and service information inside one Laravel project.',
                'placement' => 'feature',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ] as $block) {
            ContentBlock::query()->updateOrCreate(['slug' => $block['slug']], $block);
        }

        foreach ([
            [
                'name' => 'Arc Lounge Sofa',
                'slug' => 'arc-lounge-sofa',
                'sku' => 'LIV-001',
                'category_slug' => 'living',
                'excerpt' => 'Soft modular sofa for open living rooms.',
                'description' => 'Built for relaxed evenings and adaptable layouts, with textured upholstery and deep seating.',
                'price' => 1890.00,
                'old_price' => 2190.00,
                'is_featured' => true,
                'stock' => 7,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Oak Frame Bed',
                'slug' => 'oak-frame-bed',
                'sku' => 'BED-002',
                'category_slug' => 'bedroom',
                'excerpt' => 'Solid oak bed frame with a quiet silhouette.',
                'description' => 'Minimal lines, durable joinery and a warm natural finish for modern bedrooms.',
                'price' => 1290.00,
                'old_price' => null,
                'is_featured' => true,
                'stock' => 12,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Pivot Desk',
                'slug' => 'pivot-desk',
                'sku' => 'WRK-003',
                'category_slug' => 'workspace',
                'excerpt' => 'Compact desk for home offices and creative corners.',
                'description' => 'Designed for laptops, notebooks and focused sessions without visual clutter.',
                'price' => 790.00,
                'old_price' => 920.00,
                'is_featured' => true,
                'stock' => 18,
                'cover_image' => 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Cloud Nightstand',
                'slug' => 'cloud-nightstand',
                'sku' => 'BED-004',
                'category_slug' => 'bedroom',
                'excerpt' => 'Rounded bedside storage with one hidden drawer.',
                'description' => 'A small but expressive accent for bedrooms that need storage without weight.',
                'price' => 240.00,
                'old_price' => null,
                'is_featured' => false,
                'stock' => 25,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Gallery Shelving',
                'slug' => 'gallery-shelving',
                'sku' => 'LIV-005',
                'category_slug' => 'living',
                'excerpt' => 'Open shelving for books, ceramics and decor.',
                'description' => 'Creates rhythm on the wall while keeping everyday objects accessible.',
                'price' => 560.00,
                'old_price' => null,
                'is_featured' => false,
                'stock' => 9,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Axis Task Chair',
                'slug' => 'axis-task-chair',
                'sku' => 'WRK-006',
                'category_slug' => 'workspace',
                'excerpt' => 'Ergonomic chair with a cleaner visual profile.',
                'description' => 'Breathable support and simple controls for long work sessions.',
                'price' => 430.00,
                'old_price' => 499.00,
                'is_featured' => true,
                'stock' => 14,
                'cover_image' => 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
            ],
        ] as $product) {
            $category = $categories->firstWhere('slug', $product['category_slug']);

            Product::query()->updateOrCreate(
                ['slug' => $product['slug']],
                [
                    'category_id' => $category?->id,
                    'name' => $product['name'],
                    'sku' => $product['sku'],
                    'excerpt' => $product['excerpt'],
                    'description' => $product['description'],
                    'price' => $product['price'],
                    'old_price' => $product['old_price'],
                    'currency' => 'USD',
                    'cover_image' => $product['cover_image'],
                    'gallery' => [$product['cover_image']],
                    'is_featured' => $product['is_featured'],
                    'is_active' => true,
                    'stock' => $product['stock'],
                ],
            );
        }

        foreach ([
            [
                'title' => 'How to turn a catalog into a conversion channel',
                'slug' => 'catalog-conversion-channel',
                'type' => 'blog',
                'excerpt' => 'A practical content model for product storytelling, editorial pages and repeat traffic.',
                'content' => 'A strong e-commerce project needs more than product cards. Blog content helps explain collections, answer buyer questions and improve internal linking between categories and products.',
                'published_at' => now()->subDays(6),
            ],
            [
                'title' => 'Merchandising blocks that actually help users choose',
                'slug' => 'merchandising-blocks-help-users-choose',
                'type' => 'blog',
                'excerpt' => 'Use homepage sections and category intros to reduce friction in the buyer journey.',
                'content' => 'Info blocks are not just decorative. They guide users, set expectations and explain shipping, fit, materials or service advantages at the exact moment they matter.',
                'published_at' => now()->subDays(3),
            ],
            [
                'title' => 'Spring collection launch goes live this week',
                'slug' => 'spring-collection-launch-goes-live',
                'type' => 'news',
                'excerpt' => 'New product series, fresh editorial content and a homepage refresh are now scheduled.',
                'content' => 'This project structure makes it easy to announce releases, update hero blocks and support launches with articles and category placement.',
                'published_at' => now()->subDays(2),
            ],
            [
                'title' => 'Admin workflow updated for editorial publishing',
                'slug' => 'admin-workflow-updated-editorial-publishing',
                'type' => 'news',
                'excerpt' => 'The admin section now groups products, blog posts, news and promo blocks in one place.',
                'content' => 'Instead of splitting CMS tasks across several systems, teams can manage storefront structure and editorial content inside a single Laravel codebase.',
                'published_at' => now()->subDay(),
            ],
        ] as $article) {
            Article::query()->updateOrCreate(
                ['slug' => $article['slug']],
                $article + [
                    'cover_image' => 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80',
                    'is_published' => true,
                ],
            );
        }
    }
}
