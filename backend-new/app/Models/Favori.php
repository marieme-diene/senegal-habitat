<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Favori extends Model {
    use HasFactory;
    protected $fillable = ['user_id','bien_id'];
    public function user() { return $this->belongsTo(User::class); }
    public function bien() { return $this->belongsTo(Bien::class); }
}
