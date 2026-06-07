<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Visite extends Model {
    use HasFactory;
    protected $fillable = ['user_id','bien_id','date_visite','heure','statut'];
    protected $casts    = ['date_visite' => 'date'];

    public function client() { return $this->belongsTo(User::class, 'user_id'); }
    public function bien()   { return $this->belongsTo(Bien::class); }
}
