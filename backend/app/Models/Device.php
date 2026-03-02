<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Device extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'is_on',
        'brightness',
        'color_hex',
        'mode',
        'foyer_id'
    ];

    protected $casts = [
        'is_on' => 'boolean',
        'brightness' => 'integer',
    ];
}
