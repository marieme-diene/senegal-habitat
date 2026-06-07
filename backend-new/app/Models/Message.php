<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Message extends Model {
    use HasFactory;
    protected $fillable = ['expediteur_id','destinataire_id','bien_id','contenu','parent_id','lu'];
    protected $casts    = ['lu' => 'boolean'];

    public function expediteur()    { return $this->belongsTo(User::class, 'expediteur_id'); }
    public function destinataire()  { return $this->belongsTo(User::class, 'destinataire_id'); }
    public function bien()          { return $this->belongsTo(Bien::class); }
    public function parent()        { return $this->belongsTo(Message::class, 'parent_id'); }
    public function reponses()      { return $this->hasMany(Message::class, 'parent_id'); }
}
