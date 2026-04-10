<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'title',
    'slug',
    'subtitle',
    'content',
    'cta_label',
    'cta_link',
    'image',
    'placement',
    'is_active',
    'sort_order',
])]
class ContentBlock extends Model
{
    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }
}
