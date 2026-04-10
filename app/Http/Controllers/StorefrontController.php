<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Category;
use App\Models\ContentBlock;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Storefront/Home', [
            'heroBlocks' => ContentBlock::query()->where('placement', 'hero')->where('is_active', true)->orderBy('sort_order')->take(1)->get(),
            'featureBlocks' => ContentBlock::query()->where('placement', 'feature')->where('is_active', true)->orderBy('sort_order')->get(),
            'categories' => Category::query()->where('is_active', true)->orderBy('sort_order')->take(6)->get(),
            'featuredProducts' => Product::query()->with('category')->where('is_active', true)->where('is_featured', true)->take(6)->get(),
            'latestNews' => Article::query()->where('type', 'news')->where('is_published', true)->orderByDesc('published_at')->take(3)->get(),
            'latestPosts' => Article::query()->where('type', 'blog')->where('is_published', true)->orderByDesc('published_at')->take(3)->get(),
        ]);
    }

    public function catalog(): Response
    {
        return Inertia::render('Storefront/Catalog/Index', [
            'categories' => Category::query()->where('is_active', true)->orderBy('sort_order')->get(),
            'products' => Product::query()->with('category')->where('is_active', true)->orderByDesc('is_featured')->orderBy('name')->paginate(12)->withQueryString(),
        ]);
    }

    public function category(Category $category): Response
    {
        abort_unless($category->is_active, 404);

        return Inertia::render('Storefront/Catalog/Category', [
            'category' => $category,
            'categories' => Category::query()->where('is_active', true)->orderBy('sort_order')->get(),
            'products' => Product::query()->with('category')->where('category_id', $category->id)->where('is_active', true)->orderByDesc('is_featured')->orderBy('name')->paginate(12)->withQueryString(),
        ]);
    }

    public function product(Product $product): Response
    {
        abort_unless($product->is_active, 404);

        $product->load('category');

        return Inertia::render('Storefront/Catalog/Show', [
            'product' => $product,
            'relatedProducts' => Product::query()->with('category')->where('category_id', $product->category_id)->where('id', '!=', $product->id)->where('is_active', true)->take(4)->get(),
        ]);
    }

    public function articlesIndex(string $type): Response
    {
        abort_unless(in_array($type, ['blog', 'news'], true), 404);

        return Inertia::render('Storefront/Content/Index', [
            'type' => $type,
            'articles' => Article::query()->where('type', $type)->where('is_published', true)->orderByDesc('published_at')->paginate(9)->withQueryString(),
        ]);
    }

    public function articleShow(string $type, string $slug): Response
    {
        abort_unless(in_array($type, ['blog', 'news'], true), 404);

        $article = Article::query()->where('type', $type)->where('slug', $slug)->where('is_published', true)->firstOrFail();

        return Inertia::render('Storefront/Content/Show', [
            'type' => $type,
            'article' => $article,
            'relatedArticles' => Article::query()->where('type', $type)->where('id', '!=', $article->id)->where('is_published', true)->orderByDesc('published_at')->take(3)->get(),
        ]);
    }
}
