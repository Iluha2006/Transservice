<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            $table->uuid('warehouse_id')->nullable();

            $table->foreign('warehouse_id')
                ->references('id')
                ->on('warehouses')
                ->nullOnDelete();

            $table->dropIndex('cart_items_offer_id_index');
            $table->index(['offer_id', 'warehouse_id']);
        });
    }

    public function down(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropForeign(['warehouse_id']);
            $table->dropIndex(['offer_id', 'warehouse_id']);
            $table->dropColumn('warehouse_id');
            $table->index('offer_id');
        });
    }
};
