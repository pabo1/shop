<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use App\Models\ContentBlock;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'products' => Product::count(),
                'categories' => Category::count(),
                'posts' => Article::query()->where('type', 'blog')->count(),
                'news' => Article::query()->where('type', 'news')->count(),
                'contentBlocks' => ContentBlock::count(),
                'admins' => User::query()->where('is_admin', true)->count(),
            ],
            'recentProducts' => Product::query()->with('category')->latest()->take(5)->get(),
            'recentArticles' => Article::query()->latest('published_at')->take(5)->get(),
        ]);
    }
}
