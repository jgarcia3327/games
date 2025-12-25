<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('draw_options', function (Blueprint $table) {
            $table->id();
            $table->string("name", 100);
            $table->integer("percentage")->default(0);
            $table->timestamps();
        });

        DB::table('draw_options')->insert([
            'name' => '50 Pesos',
            'percentage' => 64,
        ]);
        DB::table('draw_options')->insert([
            'name' => '100 Pesos',
            'percentage' => 20,
        ]);
        DB::table('draw_options')->insert([
            'name' => '200 Pesos',
            'percentage' => 10,
        ]);
        DB::table('draw_options')->insert([
            'name' => '500 Pesos',
            'percentage' => 5,
        ]);
        DB::table('draw_options')->insert([
            'name' => '1000 Pesos',
            'percentage' => 1,
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('draw_options');
    }
};
