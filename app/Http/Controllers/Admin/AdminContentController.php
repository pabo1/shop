<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ContentBlock;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminContentController extends Controller
{
    public function articles(): Response
    {
        return Inertia::render('Admin/Articles/Index', [
            'articles' => Article::query()->orderByDesc('published_at')->get(),
        ]);
    }

    public function createArticle(): Response
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => null,
        ]);
    }

    public function storeArticle(Request $request): RedirectResponse
    {
        Article::query()->create($this->articlePayload($request));

        return to_route('admin.articles.index')->with('success', 'Article created.');
    }

    public function editArticle(Article $article): Response
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => $article,
        ]);
    }

    public function updateArticle(Request $request, Article $article): RedirectResponse
    {
        $article->update($this->articlePayload($request, $article));

        return to_route('admin.articles.index')->with('success', 'Article updated.');
    }

    public function destroyArticle(Article $article): RedirectResponse
    {
        $article->delete();

        return to_route('admin.articles.index')->with('success', 'Article deleted.');
    }

    public function blocks(): Response
    {
        return Inertia::render('Admin/Blocks/Index', [
            'blocks' => ContentBlock::query()->orderBy('placement')->orderBy('sort_order')->get(),
        ]);
    }

    public function createBlock(): Response
    {
        return Inertia::render('Admin/Blocks/Form', [
            'block' => null,
        ]);
    }

    public function storeBlock(Request $request): RedirectResponse
    {
        ContentBlock::query()->create($this->blockPayload($request));

        return to_route('admin.blocks.index')->with('success', 'Info block created.');
    }

    public function editBlock(ContentBlock $contentBlock): Response
    {
        return Inertia::render('Admin/Blocks/Form', [
            'block' => $contentBlock,
        ]);
    }

    public function updateBlock(Request $request, ContentBlock $contentBlock): RedirectResponse
    {
        $contentBlock->update($this->blockPayload($request, $contentBlock));

        return to_route('admin.blocks.index')->with('success', 'Info block updated.');
    }

    public function destroyBlock(ContentBlock $contentBlock): RedirectResponse
    {
        $contentBlock->delete();

        return to_route('admin.blocks.index')->with('success', 'Info block deleted.');
    }

    private function articlePayload(Request $request, ?Article $article = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('articles', 'slug')->ignore($article?->id)],
            'type' => ['required', Rule::in(['blog', 'news'])],
            'excerpt' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'string'],
            'cover_image' => ['nullable', 'url', 'max:2048'],
            'published_at' => ['nullable', 'date'],
            'is_published' => ['sometimes', 'boolean'],
        ]);

        return [
            'title' => $data['title'],
            'slug' => Str::slug($data['slug'] ?: $data['title']),
            'type' => $data['type'],
            'excerpt' => $data['excerpt'] ?: null,
            'content' => $data['content'] ?: null,
            'cover_image' => $data['cover_image'] ?: null,
            'published_at' => $data['published_at'] ?: (($data['is_published'] ?? false) ? now() : null),
            'is_published' => (bool) ($data['is_published'] ?? false),
        ];
    }

    private function blockPayload(Request $request, ?ContentBlock $block = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('content_blocks', 'slug')->ignore($block?->id)],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'string'],
            'cta_label' => ['nullable', 'string', 'max:255'],
            'cta_link' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'url', 'max:2048'],
            'placement' => ['required', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        return [
            'title' => $data['title'],
            'slug' => Str::slug($data['slug'] ?: $data['title']),
            'subtitle' => $data['subtitle'] ?: null,
            'content' => $data['content'] ?: null,
            'cta_label' => $data['cta_label'] ?: null,
            'cta_link' => $data['cta_link'] ?: null,
            'image' => $data['image'] ?: null,
            'placement' => $data['placement'],
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => (bool) ($data['is_active'] ?? false),
        ];
    }
}
