<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tabel Role (Superadmin, Admin, Client, Editor)
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique(); // Slug: 'superadmin'
            $table->string('label')->nullable(); // Nama Display: 'Super Administrator'
            $table->timestamps();
        });

        // Tabel Permission (Aksi spesifik)
        Schema::create('permissions', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique(); // Slug: 'file.upload'
            $table->string('label')->nullable(); // Nama Display: 'Bisa Mengunggah File'
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('roles');
        Schema::dropIfExists('permissions');
    }
};
