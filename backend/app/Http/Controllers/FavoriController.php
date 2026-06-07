<?php
namespace App\Http\Controllers;

use App\Models\Favori;
use App\Models\Bien;
use Illuminate\Http\Request;

class FavoriController extends Controller {

    public function index() {
        $favoris = Favori::with('bien.agent')
            ->where('user_id', auth()->id())
            ->latest()
            ->get();
        return response()->json($favoris);
    }

    public function add($bienId) {
        $bien = Bien::findOrFail($bienId);
        $favori = Favori::firstOrCreate([
            'user_id' => auth()->id(),
            'bien_id' => $bien->id,
        ]);
        return response()->json($favori, 201);
    }

    public function remove($bienId) {
        Favori::where('user_id', auth()->id())
              ->where('bien_id', $bienId)
              ->delete();
        return response()->json(['message' => 'Retire des favoris.']);
    }
}
