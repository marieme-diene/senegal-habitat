<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Bien extends Model {
    use HasFactory;
    protected $fillable = [
        'user_id','titre','description','prix','ville','quartier',
        'surface','chambres','salles_bain','type_bien','transaction',
        'latitude','longitude','statut',
    ];
    protected $casts = ['prix'=>'decimal:2','latitude'=>'float','longitude'=>'float'];

    public function agent()   { return $this->belongsTo(User::class, 'user_id'); }
    public function images()  { return $this->hasMany(Image::class); }
    public function favoris() { return $this->hasMany(Favori::class); }
    public function visites() { return $this->hasMany(Visite::class); }
}
