<?php
namespace App\Http\Controllers;

use App\Models\Visite;
use Illuminate\Http\Request;

class VisiteController extends Controller {

    public function index() {
        $user  = auth()->user();
        $query = Visite::with(['bien', 'client']);

        if ($user->role === 'client') {
            $query->where('user_id', $user->id);
        } elseif ($user->role === 'agent') {
            $query->whereHas('bien', fn($q) => $q->where('user_id', $user->id));
        }

        return response()->json($query->latest()->get());
    }

    public function store(Request $request) {
        $data = $request->validate([
            'bien_id'     => 'required|exists:biens,id',
            'date_visite' => 'required|date|after:today',
            'heure'       => 'nullable|string',
        ]);
        $data['user_id'] = auth()->id();
        $data['statut']  = 'en_attente';

        $visite = Visite::create($data);
        return response()->json($visite->load(['bien','client']), 201);
    }

    public function update(Request $request, $id) {
        $visite = Visite::findOrFail($id);
        $data   = $request->validate([
            'statut'      => 'required|in:en_attente,accepte,refuse',
            'date_visite' => 'nullable|date',
        ]);
        $visite->update($data);
        return response()->json($visite);
    }
}
