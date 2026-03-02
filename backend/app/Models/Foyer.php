<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Foyer extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'hardware_token'];

    public function users()
    {
        return $this->belongsToMany(User::class)->withPivot('role')->withTimestamps();
    }

    public function measurements()
    {
        return $this->hasMany(Measurement::class);
    }

    public function routines()
    {
        return $this->hasMany(Routine::class);
    }

    public function devices()
    {
        return $this->hasMany(Device::class);
    }
}
