<?php

declare(strict_types=1);

use GeekCo\CommerceJson\Enums\CurrencyEnum;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cart_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cart_id')->constrained()->cascadeOnDelete();
            $table->uuid('offer_id');
            $table->unsignedInteger('quantity')->default(1);
            $table->decimal('price_amount', 12, 2);
            $table->char('price_currency', 3)->default(CurrencyEnum::RUB->value);
            $table->timestamps();

            $table->index('cart_id');
            $table->index('offer_id');
            $table->foreign('offer_id')->references('id')->on('offers')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cart_items');
    }
};
