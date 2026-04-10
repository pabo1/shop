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
                'name' => 'Администратор магазина',
                'password' => 'password',
                'is_admin' => true,
                'email_verified_at' => now(),
            ],
        );

        User::query()->updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Тестовый пользователь',
                'password' => 'password',
                'is_admin' => false,
                'email_verified_at' => now(),
            ],
        );

        $categories = collect([
            [
                'name' => 'Гостиная',
                'slug' => 'living',
                'description' => 'Мебель и декор для уютных и выразительных гостиных.',
                'hero_title' => 'Гостиные с характером',
                'hero_text' => 'Диваны, системы хранения и акценты для квартир, студий и семейных домов.',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'Спальня',
                'slug' => 'bedroom',
                'description' => 'Мягкий текстиль, кровати и всё необходимое для спальни.',
                'hero_title' => 'Спальни для настоящего отдыха',
                'hero_text' => 'Создавайте многослойный комфорт с тактильными материалами и продуманными деталями.',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'Рабочее пространство',
                'slug' => 'workspace',
                'description' => 'Функциональная мебель и аксессуары для современного рабочего места.',
                'hero_title' => 'Фокус на работе и комфорте',
                'hero_text' => 'Столы, кресла и органайзеры, которые поддерживают ежедневную продуктивность.',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ])->map(fn (array $category) => Category::query()->updateOrCreate(['slug' => $category['slug']], $category));

        foreach ([
            [
                'title' => 'Современная мебель для реальных домов',
                'slug' => 'hero-design',
                'subtitle' => 'Интернет-магазин на Laravel',
                'content' => 'Каталог, блог, новости, промоблоки и отдельная админ-панель в одной системе.',
                'cta_label' => 'Перейти в каталог',
                'cta_link' => '/catalog',
                'placement' => 'hero',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Витрина и CMS, которые растут вместе с командой',
                'slug' => 'hero-admin',
                'subtitle' => 'Гибкие инфоблоки',
                'content' => 'Используйте инфоблоки для акций, объявлений, сезонных предложений и лендинговых секций.',
                'cta_label' => 'Открыть админку',
                'cta_link' => '/admin',
                'placement' => 'hero',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Быстрая доставка',
                'slug' => 'delivery',
                'subtitle' => 'По городу и за его пределами',
                'content' => 'Гибкие варианты доставки, самовывоз и удобное планирование приезда курьера.',
                'placement' => 'feature',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Консультации по интерьеру',
                'slug' => 'consulting',
                'subtitle' => 'Для квартир и частных домов',
                'content' => 'Блог, новости и истории о товарах помогают покупателю выбирать увереннее.',
                'placement' => 'feature',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Контент под управлением CMS',
                'slug' => 'cms',
                'subtitle' => 'Блог, новости и акции',
                'content' => 'Храните запуск товаров, редакционный контент и сервисную информацию внутри одного Laravel-проекта.',
                'placement' => 'feature',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ] as $block) {
            ContentBlock::query()->updateOrCreate(['slug' => $block['slug']], $block);
        }

        foreach ([
            [
                'name' => 'Модульный диван Arc Lounge',
                'slug' => 'arc-lounge-sofa',
                'sku' => 'LIV-001',
                'category_slug' => 'living',
                'excerpt' => 'Мягкий модульный диван для просторной гостиной.',
                'description' => 'Создан для спокойных вечеров и гибкой расстановки: фактурная обивка, глубокая посадка и современный силуэт.',
                'price' => 1890.00,
                'old_price' => 2190.00,
                'is_featured' => true,
                'stock' => 7,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Кровать Oak Frame',
                'slug' => 'oak-frame-bed',
                'sku' => 'BED-002',
                'category_slug' => 'bedroom',
                'excerpt' => 'Кровать из массива дуба с лаконичным силуэтом.',
                'description' => 'Минималистичные линии, надёжная конструкция и тёплая натуральная отделка для современной спальни.',
                'price' => 1290.00,
                'old_price' => null,
                'is_featured' => true,
                'stock' => 12,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Стол Pivot Desk',
                'slug' => 'pivot-desk',
                'sku' => 'WRK-003',
                'category_slug' => 'workspace',
                'excerpt' => 'Компактный стол для домашнего офиса и творческого уголка.',
                'description' => 'Подходит для ноутбука, блокнотов и сосредоточенной работы без визуального шума.',
                'price' => 790.00,
                'old_price' => 920.00,
                'is_featured' => true,
                'stock' => 18,
                'cover_image' => 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Тумба Cloud Nightstand',
                'slug' => 'cloud-nightstand',
                'sku' => 'BED-004',
                'category_slug' => 'bedroom',
                'excerpt' => 'Округлая прикроватная тумба с одним скрытым ящиком.',
                'description' => 'Небольшой, но выразительный акцент для спальни, где важно хранение без тяжёлого визуального объёма.',
                'price' => 240.00,
                'old_price' => null,
                'is_featured' => false,
                'stock' => 25,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Стеллаж Gallery Shelving',
                'slug' => 'gallery-shelving',
                'sku' => 'LIV-005',
                'category_slug' => 'living',
                'excerpt' => 'Открытый стеллаж для книг, керамики и декора.',
                'description' => 'Создаёт ритм в интерьере и помогает держать любимые вещи под рукой.',
                'price' => 560.00,
                'old_price' => null,
                'is_featured' => false,
                'stock' => 9,
                'cover_image' => 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            ],
            [
                'name' => 'Кресло Axis Task Chair',
                'slug' => 'axis-task-chair',
                'sku' => 'WRK-006',
                'category_slug' => 'workspace',
                'excerpt' => 'Эргономичное кресло с более чистым визуальным профилем.',
                'description' => 'Воздушная поддержка и простые регулировки для долгих рабочих сессий.',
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
                'title' => 'Как превратить каталог в инструмент продаж',
                'slug' => 'catalog-conversion-channel',
                'type' => 'blog',
                'excerpt' => 'Практичная модель контента для презентации товаров, редакционных страниц и повторных визитов.',
                'content' => 'Сильному интернет-магазину мало карточек товаров. Блог помогает раскрывать коллекции, отвечать на вопросы покупателей и усиливать внутреннюю перелинковку между категориями и товарами.',
                'published_at' => now()->subDays(6),
            ],
            [
                'title' => 'Инфоблоки, которые действительно помогают выбрать',
                'slug' => 'merchandising-blocks-help-users-choose',
                'type' => 'blog',
                'excerpt' => 'Используйте секции главной страницы и вводные блоки категорий, чтобы уменьшить трение на пути к покупке.',
                'content' => 'Инфоблоки не просто украшают сайт. Они направляют пользователя, задают ожидания и объясняют доставку, материалы, сервис или преимущества именно в тот момент, когда это важно.',
                'published_at' => now()->subDays(3),
            ],
            [
                'title' => 'На этой неделе запускается весенняя коллекция',
                'slug' => 'spring-collection-launch-goes-live',
                'type' => 'news',
                'excerpt' => 'Запланированы новая серия товаров, свежий редакционный контент и обновление главной страницы.',
                'content' => 'Такая структура проекта позволяет легко анонсировать релизы, менять hero-блоки и поддерживать запуск материалов статьями и размещением в категориях.',
                'published_at' => now()->subDays(2),
            ],
            [
                'title' => 'Обновлён рабочий процесс публикации в админке',
                'slug' => 'admin-workflow-updated-editorial-publishing',
                'type' => 'news',
                'excerpt' => 'Теперь товары, статьи блога, новости и промоблоки собраны в одном административном разделе.',
                'content' => 'Вместо распределения CMS-задач по нескольким системам команда может управлять структурой витрины и редакционным контентом внутри одного Laravel-кода.',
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

