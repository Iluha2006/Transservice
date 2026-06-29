<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->foreignUuid('pickup_point_id')
                ->nullable()
                ->constrained('pickup_points')
                ->nullOnDelete()
                ->comment('Выбранный пункт самовывоза');

            $table->foreignUuid('transport_company_id')
                ->nullable()
                ->constrained('transport_companies')
                ->nullOnDelete()
                ->comment('Выбранная транспортная компания');

            $table->json('delivery_details')
                ->nullable()
                ->comment('Дополнительные параметры доставки (способ ТК и пр.)');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropForeign(['pickup_point_id']);
            $table->dropForeign(['transport_company_id']);
            $table->dropColumn([
                'pickup_point_id',
                'transport_company_id',
                'delivery_details',
            ]);
        });
    }
};
