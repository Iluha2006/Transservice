<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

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

require __DIR__.'/settings.php';
