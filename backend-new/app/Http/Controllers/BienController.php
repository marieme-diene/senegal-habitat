<?php
namespace App\Http\Controllers;

use App\Models\Bien;
use Illuminate\Http\Request;

class BienController extends Controller {

    public function index(Request $request) {
        $query = Bien::with('agent')->where('statut', 'valide');

        if ($request->ville)        $query->where('ville', $request->ville);
        if ($request->type_bien)    $query->where('type_bien', $request->type_bien);
        if ($request->transaction)  $query->where('transaction', $request->transaction);
        if ($request->prix_min)     $query->where('prix', '>=', $request->prix_min);
        if ($request->prix_max)     $query->where('prix', '<=', $request->prix_max);
        if ($request->chambres) {
            if ($request->chambres === '4+') $query->where('chambres', '>=', 4);
            else $query->where('chambres', $request->chambres);
        }
        if ($request->search) {
            $query->where(fn($q) =>
                $q->where('titre', 'like', "%{$request->search}%")
                  ->orWhere('quartier', 'like', "%{$request->search}%")
            );
        }

        return response()->json($query->latest()->paginate(12));
    }

    public function show($id) {
        $bien = Bien::with(['agent', 'images'])->findOrFail($id);
        return response()->json($bien);
    }

    public function store(Request $request) {
        $data = $request->validate([
            'titre'       => 'required|string|max:200',
            'description' => 'required|string',
            'prix'        => 'required|numeric|min:0',
            'ville'       => 'required|string|max:100',
            'quartier'    => 'required|string|max:100',
            'surface'     => 'nullable|numeric|min:0',
            'chambres'    => 'nullable|integer|min:0',
            'salles_bain' => 'nullable|integer|min:0',
            'type_bien'   => 'required|in:Appartement,Maison,Villa,Terrain,Immeuble,Bureau,Boutique',
            'transaction' => 'required|in:Vente,Location',
            'latitude'    => 'nullable|numeric',
            'longitude'   => 'nullable|numeric',
        ]);

        $data['user_id'] = auth()->id();
        $data['statut']  = 'en_attente';

        $bien = Bien::create($data);
        return response()->json($bien->load('agent'), 201);
    }

    public function update(Request $request, $id) {
        $bien = Bien::findOrFail($id);
        if ($bien->user_id !== auth()->id() && !auth()->user()->role === 'admin') {
            return response()->json(['message' => 'Non autorise.'], 403);
        }
        $bien->update($request->only([
            'titre','description','prix','ville','quartier',
            'surface','chambres','salles_bain','type_bien','transaction',
            'latitude','longitude'
        ]));
        return response()->json($bien);
    }

    public function destroy($id) {
        $bien = Bien::findOrFail($id);
        if ($bien->user_id !== auth()->id() && auth()->user()->role !== 'admin') {
            return response()->json(['message' => 'Non autorise.'], 403);
        }
        $bien->delete();
        return response()->json(['message' => 'Annonce supprimee.']);
    }
}
