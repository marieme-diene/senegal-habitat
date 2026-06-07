<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('biens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('titre');
            $table->text('description')->nullable();
            $table->decimal('prix', 15, 2);
            $table->string('ville', 100);
            $table->string('quartier', 100)->nullable();
            $table->decimal('surface', 10, 2)->nullable();
            $table->integer('chambres')->nullable();
            $table->integer('salles_bain')->nullable();
            $table->enum('type_bien', ['Appartement','Maison','Villa','Terrain','Immeuble','Bureau','Boutique']);
            $table->enum('transaction', ['Vente','Location']);
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->enum('statut', ['en_attente','valide','refuse'])->default('en_attente');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('biens'); }
};
