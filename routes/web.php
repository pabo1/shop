<?php

use App\Http\Controllers\Admin\AdminCatalogController;
use App\Http\Controllers\Admin\AdminContentController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StorefrontController::class, 'home'])->name('home');
Route::get('/catalog', [StorefrontController::class, 'catalog'])->name('catalog.index');
Route::get('/catalog/{category:slug}', [StorefrontController::class, 'category'])->name('catalog.category');
Route::get('/products/{product:slug}', [StorefrontController::class, 'product'])->name('catalog.show');
Route::get('/blog', fn () => app(StorefrontController::class)->articlesIndex('blog'))->name('blog.index');
Route::get('/blog/{slug}', fn (string $slug) => app(StorefrontController::class)->articleShow('blog', $slug))->name('blog.show');
Route::get('/news', fn () => app(StorefrontController::class)->articlesIndex('news'))->name('news.index');
Route::get('/news/{slug}', fn (string $slug) => app(StorefrontController::class)->articleShow('news', $slug))->name('news.show');

Route::get('/dashboard', function () {
    return to_route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', 'admin'])
    ->group(function (): void {
        Route::get('/', AdminDashboardController::class)->name('dashboard');

        Route::get('/products', [AdminCatalogController::class, 'products'])->name('products.index');
        Route::get('/products/create', [AdminCatalogController::class, 'createProduct'])->name('products.create');
        Route::post('/products', [AdminCatalogController::class, 'storeProduct'])->name('products.store');
        Route::get('/products/{product}/edit', [AdminCatalogController::class, 'editProduct'])->name('products.edit');
        Route::match(['put', 'patch'], '/products/{product}', [AdminCatalogController::class, 'updateProduct'])->name('products.update');
        Route::delete('/products/{product}', [AdminCatalogController::class, 'destroyProduct'])->name('products.destroy');

        Route::get('/categories', [AdminCatalogController::class, 'categories'])->name('categories.index');
        Route::get('/categories/create', [AdminCatalogController::class, 'createCategory'])->name('categories.create');
        Route::post('/categories', [AdminCatalogController::class, 'storeCategory'])->name('categories.store');
        Route::get('/categories/{category}/edit', [AdminCatalogController::class, 'editCategory'])->name('categories.edit');
        Route::match(['put', 'patch'], '/categories/{category}', [AdminCatalogController::class, 'updateCategory'])->name('categories.update');
        Route::delete('/categories/{category}', [AdminCatalogController::class, 'destroyCategory'])->name('categories.destroy');

        Route::get('/articles', [AdminContentController::class, 'articles'])->name('articles.index');
        Route::get('/articles/create', [AdminContentController::class, 'createArticle'])->name('articles.create');
        Route::post('/articles', [AdminContentController::class, 'storeArticle'])->name('articles.store');
        Route::get('/articles/{article}/edit', [AdminContentController::class, 'editArticle'])->name('articles.edit');
        Route::match(['put', 'patch'], '/articles/{article}', [AdminContentController::class, 'updateArticle'])->name('articles.update');
        Route::delete('/articles/{article}', [AdminContentController::class, 'destroyArticle'])->name('articles.destroy');

        Route::get('/blocks', [AdminContentController::class, 'blocks'])->name('blocks.index');
        Route::get('/blocks/create', [AdminContentController::class, 'createBlock'])->name('blocks.create');
        Route::post('/blocks', [AdminContentController::class, 'storeBlock'])->name('blocks.store');
        Route::get('/blocks/{contentBlock}/edit', [AdminContentController::class, 'editBlock'])->name('blocks.edit');
        Route::match(['put', 'patch'], '/blocks/{contentBlock}', [AdminContentController::class, 'updateBlock'])->name('blocks.update');
        Route::delete('/blocks/{contentBlock}', [AdminContentController::class, 'destroyBlock'])->name('blocks.destroy');
    });

require __DIR__.'/auth.php';
