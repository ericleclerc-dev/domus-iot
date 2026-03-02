<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Routine extends Model
{
    protected $fillable = ['name', 'trigger_type', 'trigger_operator', 'trigger_value', 'action_payload', 'is_active', 'last_triggered_at', 'foyer_id'];
    protected $casts = [
        'action_payload' => 'array',
        'is_active' => 'boolean',
        'last_triggered_at' => 'datetime'
    ];
}
