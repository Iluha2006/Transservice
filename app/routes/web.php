<?php

use App\Http\Controllers\CallbackRequestController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\SearchController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');

Route::get('/maintenance', function () {
    return response()->view('maintenance');
})->name('maintenance');

Route::get('/search', SearchController::class)
    ->middleware('throttle:search')
    ->name('search');

Route::inertia('/politics', 'legal/politics')->name('politics');
Route::get('/login', fn () => redirect('/admin/login'))->name('login');
Route::get('/register', fn () => redirect('/admin/login'));

Route::post('/register', RegisterController::class)
    ->middleware('throttle:10,1')
    ->name('register');

Route::post('/callback-request', CallbackRequestController::class)
    ->middleware('throttle:10,1')
    ->name('callback-request');

Route::inertia('/profile', 'profile')
    ->middleware('auth')
    ->name('profile');

Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/filter', [ProductController::class, 'filter'])->name('products.filter');
Route::get('/products/{product}', [ProductController::class, '__invoke'])->name('products.show');

Route::middleware(['auth', 'throttle:60,1'])->group(function () {
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart/add', [CartController::class, 'add'])
        ->middleware('commercejson.idempotency')
        ->name('cart.add');
    Route::patch('/cart/{cartItem}', [CartController::class, 'update'])
        ->middleware('commercejson.idempotency')
        ->name('cart.update');
    Route::delete('/cart/{cartItem}', [CartController::class, 'remove'])
        ->middleware('commercejson.idempotency')
        ->name('cart.remove');

    Route::post('/checkout', CheckoutController::class)
        ->middleware('commercejson.idempotency')
        ->name('checkout');

    Route::get('/api/documentation', function () {
        return view('api.documentation');
    })->name('api.documentation');

    Route::get('/api/spec.yaml', function () {
        return response()->file(resource_path('api/spec.yaml'));
    })->name('api.spec');
});
