<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCatalogController extends Controller
{
    public function products(): Response
    {
        return Inertia::render('Admin/Products/Index', [
            'products' => Product::query()->with('category')->orderByDesc('is_featured')->orderBy('name')->get(),
        ]);
    }

    public function createProduct(): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => null,
            'categories' => Category::query()->where('is_active', true)->orderBy('sort_order')->orderBy('name')->get(),
        ]);
    }

    public function storeProduct(Request $request): RedirectResponse
    {
        Product::query()->create($this->productPayload($request));

        return to_route('admin.products.index')->with('success', 'Product created.');
    }

    public function editProduct(Product $product): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => $product,
            'categories' => Category::query()->where('is_active', true)->orderBy('sort_order')->orderBy('name')->get(),
        ]);
    }

    public function updateProduct(Request $request, Product $product): RedirectResponse
    {
        $product->update($this->productPayload($request, $product));

        return to_route('admin.products.index')->with('success', 'Product updated.');
    }

    public function destroyProduct(Product $product): RedirectResponse
    {
        $product->delete();

        return to_route('admin.products.index')->with('success', 'Product deleted.');
    }

    public function categories(): Response
    {
        return Inertia::render('Admin/Categories/Index', [
            'categories' => Category::query()->withCount('products')->orderBy('sort_order')->get(),
        ]);
    }

    public function createCategory(): Response
    {
        return Inertia::render('Admin/Categories/Form', [
            'category' => null,
        ]);
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        Category::query()->create($this->categoryPayload($request));

        return to_route('admin.categories.index')->with('success', 'Category created.');
    }

    public function editCategory(Category $category): Response
    {
        return Inertia::render('Admin/Categories/Form', [
            'category' => $category,
        ]);
    }

    public function updateCategory(Request $request, Category $category): RedirectResponse
    {
        $category->update($this->categoryPayload($request, $category));

        return to_route('admin.categories.index')->with('success', 'Category updated.');
    }

    public function destroyCategory(Category $category): RedirectResponse
    {
        $category->delete();

        return to_route('admin.categories.index')->with('success', 'Category deleted.');
    }

    private function categoryPayload(Request $request, ?Category $category = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('categories', 'slug')->ignore($category?->id)],
            'description' => ['nullable', 'string'],
            'hero_title' => ['nullable', 'string', 'max:255'],
            'hero_text' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        return [
            'name' => $data['name'],
            'slug' => Str::slug($data['slug'] ?: $data['name']),
            'description' => $data['description'] ?: null,
            'hero_title' => $data['hero_title'] ?: null,
            'hero_text' => $data['hero_text'] ?: null,
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => (bool) ($data['is_active'] ?? false),
        ];
    }

    private function productPayload(Request $request, ?Product $product = null): array
    {
        $data = $request->validate([
            'category_id' => ['required', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('products', 'slug')->ignore($product?->id)],
            'sku' => ['required', 'string', 'max:255', Rule::unique('products', 'sku')->ignore($product?->id)],
            'excerpt' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'old_price' => ['nullable', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],
            'cover_image' => ['nullable', 'url', 'max:2048'],
            'gallery' => ['nullable', 'string'],
            'stock' => ['nullable', 'integer', 'min:0'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $gallery = collect(preg_split('/[\r\n,]+/', (string) ($data['gallery'] ?? ''), -1, PREG_SPLIT_NO_EMPTY))
            ->map(static fn (string $item): string => trim($item))
            ->filter()
            ->values()
            ->all();

        return [
            'category_id' => (int) $data['category_id'],
            'name' => $data['name'],
            'slug' => Str::slug($data['slug'] ?: $data['name']),
            'sku' => Str::upper($data['sku']),
            'excerpt' => $data['excerpt'] ?: null,
            'description' => $data['description'] ?: null,
            'price' => $data['price'],
            'old_price' => $data['old_price'] ?: null,
            'currency' => Str::upper($data['currency']),
            'cover_image' => $data['cover_image'] ?: null,
            'gallery' => $gallery ?: null,
            'stock' => $data['stock'] ?? 0,
            'is_featured' => (bool) ($data['is_featured'] ?? false),
            'is_active' => (bool) ($data['is_active'] ?? false),
        ];
    }
}
