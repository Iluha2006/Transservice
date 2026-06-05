<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\SearchController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');

Route::get('/search', SearchController::class)
    ->middleware('throttle:search')
    ->name('search');

Route::get('/products/{product}', ProductController::class)->name('products.show');

Route::inertia('/politics', 'legal/politics')->name('politics');

Route::redirect('/login', '/admin/login')->name('login');
Route::redirect('/register', '/admin/login');

Route::middleware(['auth'])->group(function () {
    Route::get('/api/documentation', function () {
        return view('api.documentation');
    })->name('api.documentation');

    Route::get('/api/spec.yaml', function () {
        return response()->file(resource_path('api/spec.yaml'));
    })->name('api.spec');
});
