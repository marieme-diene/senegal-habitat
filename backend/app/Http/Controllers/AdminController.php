<?php
namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Bien;
use App\Models\Visite;
use App\Models\Message;
use Illuminate\Http\Request;

class AdminController extends Controller {

    public function stats() {
        return response()->json([
            'total_users'      => User::count(),
            'total_clients'    => User::where('role','client')->count(),
            'total_agents'     => User::where('role','agent')->count(),
            'total_annonces'   => Bien::count(),
            'annonces_valides' => Bien::where('statut','valide')->count(),
            'annonces_attente' => Bien::where('statut','en_attente')->count(),
            'total_visites'    => Visite::count(),
            'total_messages'   => Message::count(),
            'annonces_villes'  => Bien::selectRaw('ville, count(*) as total')
                                    ->groupBy('ville')->pluck('total','ville'),
            'annonces_types'   => Bien::selectRaw('type_bien, count(*) as total')
                                    ->groupBy('type_bien')->pluck('total','type_bien'),
        ]);
    }

    public function users(Request $request) {
        $query = User::query();
        if ($request->role)   $query->where('role', $request->role);
        if ($request->search) {
            $query->where(fn($q) =>
                $q->where('nom', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%")
            );
        }
        return response()->json($query->latest()->paginate(20));
    }

    public function updateUser(Request $request, $id) {
        $user = User::findOrFail($id);
        $data = $request->validate([
            'actif' => 'nullable|boolean',
            'role'  => 'nullable|in:client,agent,admin',
        ]);
        $user->update($data);
        return response()->json($user);
    }

    public function deleteUser($id) {
        User::findOrFail($id)->delete();
        return response()->json(['message' => 'Utilisateur supprime.']);
    }

    public function validerBien($id) {
        $bien = Bien::findOrFail($id);
        $bien->update(['statut' => 'valide']);
        return response()->json($bien);
    }

    public function refuserBien($id) {
        $bien = Bien::findOrFail($id);
        $bien->update(['statut' => 'refuse']);
        return response()->json($bien);
    }
}
