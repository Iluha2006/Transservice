<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('one_time_passwords', function (Blueprint $table) {
            $table->id();
            $table->string('password')->comment('Пароль');
            $table->text('origin_properties')->nullable()->comment('Свойства');
            $table->dateTime('expires_at')->comment('Время жизни');
            $table->morphs('authenticatable');
            $table->timestamps();
            $table->index('expires_at');
            $table->comment('Одноразовые пароли');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('one_time_passwords');
    }
};
