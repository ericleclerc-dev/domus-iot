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
        Schema::table('measurements', function (Blueprint $table) {
            $table->foreignId('foyer_id')->nullable()->constrained()->onDelete('cascade');
        });

        Schema::table('routines', function (Blueprint $table) {
            $table->foreignId('foyer_id')->nullable()->constrained()->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::table('measurements', function (Blueprint $table) { $table->dropForeign(['foyer_id']); $table->dropColumn('foyer_id'); });
        Schema::table('routines', function (Blueprint $table) { $table->dropForeign(['foyer_id']); $table->dropColumn('foyer_id'); });
    }
};
