<?php
namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller {

    public function index() {
        $userId = auth()->id();
        $messages = Message::with(['expediteur', 'destinataire', 'bien'])
            ->where('expediteur_id', $userId)
            ->orWhere('destinataire_id', $userId)
            ->latest()
            ->get();
        return response()->json($messages);
    }

    public function store(Request $request) {
        $data = $request->validate([
            'destinataire_id' => 'required|exists:users,id',
            'bien_id'         => 'nullable|exists:biens,id',
            'contenu'         => 'required|string|max:2000',
        ]);
        $data['expediteur_id'] = auth()->id();
        $message = Message::create($data);
        return response()->json($message->load(['expediteur','destinataire']), 201);
    }

    public function reply(Request $request, $id) {
        $original = Message::findOrFail($id);
        $data = $request->validate(['contenu' => 'required|string|max:2000']);
        $reply = Message::create([
            'expediteur_id'   => auth()->id(),
            'destinataire_id' => $original->expediteur_id,
            'bien_id'         => $original->bien_id,
            'contenu'         => $data['contenu'],
            'parent_id'       => $original->id,
        ]);
        return response()->json($reply->load(['expediteur','destinataire']), 201);
    }
}
