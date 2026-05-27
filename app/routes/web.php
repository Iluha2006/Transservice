<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

// Документация API
Route::middleware(['auth'])->group(function () {
    Route::get('/api/documentation', function () {
        return view('api.documentation');
    })->name('api.documentation');

    Route::get('/api/spec.yaml', function () {
        return response()->file(resource_path('api/spec.yaml'));
    })->name('api.spec');
});

require __DIR__.'/settings.php';
