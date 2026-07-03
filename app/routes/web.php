<?php

use App\Http\Controllers\CallbackRequestController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PasswordSetupController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProductRequestController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\SearchController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::get('/maintenance', function () {
    return response()->view('maintenance');
})->name('maintenance');

Route::get('/search', SearchController::class)
    ->middleware('throttle:search')
    ->name('search');

Route::inertia('/contacts', 'contacts')->name('contacts');
Route::inertia('/about', 'about')->name('about');
Route::inertia('/for-fleets', 'for-fleets')->name('forFleets');
Route::inertia('/for-suppliers', 'for-suppliers')->name('forSuppliers');
Route::inertia('/for-buyers', 'for-buyers')->name('forBuyers');
Route::inertia('/payment-delivery', 'payment-delivery')->name('paymentDelivery');
Route::inertia('/warranty-returns', 'warranty-returns')->name('warrantyReturns');
Route::inertia('/politics', 'legal/politics')->name('politics');
Route::get('/login', fn () => redirect('/'))->name('login');
Route::get('/register', fn () => redirect('/'));

Route::post('/register', RegisterController::class)
    ->middleware('throttle:10,1')
    ->name('register');

Route::post('/callback-request', CallbackRequestController::class)
    ->middleware('throttle:10,1')
    ->name('callback-request');

Route::post('/product-request', ProductRequestController::class)
    ->middleware(['auth', 'throttle:10,1'])
    ->name('product-request');

Route::get('/password/setup', [PasswordSetupController::class, 'create'])
    ->name('password.setup');
Route::post('/password/setup', [PasswordSetupController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('password.setup.store');

Route::prefix('/profile')->middleware('auth')->group(function () {
    Route::get('/', [ProfileController::class, 'index'])->name('profile');
    Route::get('/documents', [ProfileController::class, 'documents'])->name('profile.documents');
    Route::get('/orders/{statusGroup?}', [ProfileController::class, 'orders'])
        ->whereIn('statusGroup', ['active', 'completed', 'cancelled'])
        ->name('profile.orders');
    Route::get('/orders/{order}', [ProfileController::class, 'show'])
        ->whereUuid('order')
        ->name('profile.orders.show');
    Route::post('/orders/{order}/cancel', [ProfileController::class, 'cancel'])
        ->whereUuid('order')
        ->middleware('throttle:10,1')
        ->name('profile.orders.cancel');

    Route::get('/reconciliation', [ProfileController::class, 'reconciliation'])
        ->name('profile.reconciliation');
    Route::post('/reconciliation', [ProfileController::class, 'sendReconciliation'])
        ->middleware('throttle:5,1')
        ->name('profile.reconciliation.send');
});

Route::middleware('throttle:120,1')->group(function () {
    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::get('/products/filter', [ProductController::class, 'filter'])->name('products.filter');
    Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');
});

Route::middleware('auth')->group(function () {
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
});

Route::middleware(['auth', 'throttle:60,1'])->group(function () {
    Route::post('/cart/add', [CartController::class, 'add'])
        ->middleware('commercejson.idempotency')
        ->name('cart.add');
    Route::patch('/cart/{cartItem}', [CartController::class, 'update'])
        ->middleware('commercejson.idempotency')
        ->name('cart.update');
    Route::delete('/cart/{cartItem}', [CartController::class, 'remove'])
        ->middleware('commercejson.idempotency')
        ->name('cart.remove');
    Route::post('/cart/clear', [CartController::class, 'clear'])
        ->name('cart.clear');

    Route::get('/checkout', [CheckoutController::class, 'index'])
        ->name('checkout.index');
    Route::post('/checkout', [CheckoutController::class, 'store'])
        ->middleware('commercejson.idempotency')
        ->name('checkout.store');
    Route::get('/checkout/success/{order}', [CheckoutController::class, 'success'])
        ->name('checkout.success');

    Route::get('/api/documentation', function () {
        return view('api.documentation');
    })->name('api.documentation');

    Route::get('/api/spec.yaml', function () {
        return response()->file(resource_path('api/spec.yaml'));
    })->name('api.spec');
});
