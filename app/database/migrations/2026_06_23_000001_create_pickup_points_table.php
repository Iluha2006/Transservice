<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pickup_points', function (Blueprint $table) {
            $table->uuid('id')->primary()->comment('Первичный ключ');
            $table->boolean('is_active')->default(true)->comment('Активность пункта');
            $table->unsignedSmallInteger('sort')->default(0)->comment('Порядок сортировки');
            $table->string('name')->comment('Название пункта');
            $table->text('address')->comment('Адрес');
            $table->string('phone', 50)->nullable()->comment('Телефон');
            $table->string('email')->nullable()->comment('Email');
            $table->text('opening_hours')->nullable()->comment('Режим работы');
            $table->text('description')->nullable()->comment('Описание, ориентиры');
            $table->decimal('latitude', 10, 7)->comment('Широта');
            $table->decimal('longitude', 10, 7)->comment('Долгота');
            $table->timestamps();
            $table->softDeletes();

            $table->comment('Пункты самовывоза заказов');

            $table->index('is_active', 'idx_pickup_points_is_active');
            $table->index('sort', 'idx_pickup_points_sort');
            $table->index(['is_active', 'sort'], 'idx_pickup_points_active_sort');
            $table->index('name', 'idx_pickup_points_name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pickup_points');
    }
};
