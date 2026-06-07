<?php
// app/Models/User.php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class User extends Authenticatable {
    use HasApiTokens, HasFactory, Notifiable;
    protected $fillable = ['nom','prenom','email','telephone','password','role','actif'];
    protected $hidden   = ['password','remember_token'];
    protected $casts    = ['password'=>'hashed','actif'=>'boolean'];
    public function biens()   { return $this->hasMany(Bien::class, 'user_id'); }
    public function favoris() { return $this->hasMany(Favori::class); }
}
