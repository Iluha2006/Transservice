<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transport_companies', function (Blueprint $table) {
            $table->id()->comment('Первичный ключ');
            $table->boolean('is_active')->default(true)->comment('Активность компании');
            $table->unsignedSmallInteger('sort')->default(0)->comment('Порядок сортировки');
            $table->string('name')->comment('Название транспортной компании');
            $table->text('description')->nullable()->comment('Описание, условия сотрудничества');
            $table->string('website')->nullable()->comment('Сайт компании');
            $table->string('phone', 50)->nullable()->comment('Телефон');
            $table->string('logo', 255)->nullable()->comment('Путь к файлу логотипа');
            $table->json('delivery_methods')->nullable()->comment('Способы доставки: массив объектов {type, label, price, delivery_days}');
            $table->timestamps();
            $table->softDeletes();

            $table->comment('Транспортные компании для доставки заказов');

            $table->index('is_active', 'idx_transport_companies_is_active');
            $table->index('sort', 'idx_transport_companies_sort');
            $table->index(['is_active', 'sort'], 'idx_transport_companies_active_sort');
            $table->index('name', 'idx_transport_companies_name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transport_companies');
    }
};
