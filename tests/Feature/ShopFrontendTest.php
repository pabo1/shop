<?php

use App\Models\User;

it('renders the storefront pages', function (): void {
    $this->get('/')->assertOk();
    $this->get('/catalog')->assertOk();
    $this->get('/blog')->assertOk();
    $this->get('/news')->assertOk();
});

it('protects the admin area for admins only', function (): void {
    $user = User::factory()->create(['is_admin' => false]);

    $this->actingAs($user)
        ->get('/admin')
        ->assertForbidden();
});

it('allows admins into the admin area', function (): void {
    $admin = User::factory()->create(['is_admin' => true]);

    $this->actingAs($admin)
        ->get('/admin')
        ->assertOk();
});
