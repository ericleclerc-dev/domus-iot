<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('devices', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('foyer_id');
            $table->string('name');
            $table->boolean('is_on')->default(false);
            $table->integer('brightness')->default(20);
            $table->string('color_hex')->default('#FFFFFF');
            $table->timestamps();
            $table->unique(['name', 'foyer_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('devices');
    }
};
