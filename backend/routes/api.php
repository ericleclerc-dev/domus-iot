<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Measurement;
use App\Models\Device;
use App\Models\Routine;
use App\Models\User;
use App\Models\Foyer;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

function getCurrentFoyer(Request $request) {
    if ($request->hasHeader('X-Hardware-Token')) {
        return Foyer::where('hardware_token', $request->header('X-Hardware-Token'))->first();
    }

    if ($request->user()) {
        return $request->user()->foyers->first();
    }

    return null;
}

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/foyer/members', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $members = $foyer->users()->select('users.id', 'users.name', 'users.email', 'foyer_user.role')->get();
        return response()->json($members);
    });

    Route::post('/foyer/invite', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $currentUserRole = $request->user()->foyers()->where('foyer_id', $foyer->id)->first()->pivot->role ?? null;
        if ($currentUserRole !== 'admin') {
            return response()->json(['error' => 'Seul un administrateur peut inviter un membre'], 403);
        }

        $request->validate(['email' => 'required|email']);

        $userToInvite = User::where('email', $request->email)->first();
        if (!$userToInvite) {
            return response()->json(['error' => 'Aucun utilisateur trouvé avec cet email'], 404);
        }

        if ($foyer->users()->where('user_id', $userToInvite->id)->exists()) {
            return response()->json(['error' => 'Cet utilisateur est déjà dans le foyer'], 400);
        }

        $foyer->users()->attach($userToInvite->id, ['role' => 'member']);

        return response()->json(['message' => 'Membre ajouté avec succès !']);
    });

    Route::delete('/foyer/members/{userId}', function (Request $request, $userId) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $currentUserRole = $request->user()->foyers()->where('foyer_id', $foyer->id)->first()->pivot->role ?? null;

        if ($currentUserRole !== 'admin' && $request->user()->id != $userId) {
            return response()->json(['error' => 'Non autorisé'], 403);
        }

        if ($currentUserRole === 'admin' && $request->user()->id == $userId) {
            $adminCount = $foyer->users()->wherePivot('role', 'admin')->count();
            if ($adminCount <= 1) {
                return response()->json(['error' => 'Vous êtes le dernier administrateur, vous ne pouvez pas quitter.'], 400);
            }
        }

        $foyer->users()->detach($userId);

        return response()->json(['message' => 'Membre retiré du foyer.']);
    });

    Route::get('/user', function (Request $request) {
        return response()->json($request->user()->load('foyers'));
    });

    Route::get('/led-state', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $device = Device::firstOrCreate(
            ['name' => 'Bandeau Salon', 'foyer_id' => $foyer->id],
            ['is_on' => false, 'brightness' => 100, 'color_hex' => '#FFFFFF']
        );
        return response()->json($device);
    });

    Route::post('/led-state', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $validated = $request->validate([
            'is_on' => 'boolean',
            'brightness' => 'integer|min:0|max:255',
            'color_hex' => 'string',
            'mode' => 'string'
        ]);

        $device = Device::where('name', 'Bandeau Salon')->where('foyer_id', $foyer->id)->first();
        if ($device) {
            $device->update($validated);
        }
        return response()->json(['message' => 'État LED sauvegardé', 'data' => $device]);
    });

    Route::get('/sensor-data', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(null);

        $latest = Measurement::where('foyer_id', $foyer->id)->latest()->first();
        if ($latest) {
            return response()->json([
                'temperature' => $latest->temperature,
                'humidity'    => $latest->humidity,
                'updated_at'  => $latest->created_at->format('d/m/Y H:i:s')
            ]);
        }
        return response()->json(null);
    });

    Route::get('/sensor-history', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json([]);

        $range = $request->query('range', '24h');
        $limit = $range === '7j' ? 1000 : 200;

        $measurements = Measurement::where('foyer_id', $foyer->id)
            ->latest()->take($limit)->get()->reverse()->values();

        $total = $measurements->count();
        if ($total === 0) return response()->json([]);

        $step = max(1, floor($total / 60));
        $history = $measurements->nth($step)->map(function ($m) use ($range) {
            return [
                'temperature' => round($m->temperature, 1),
                'humidity' => round($m->humidity, 1),
                'time' => $range === '7j' ? $m->created_at->format('d/m') : $m->created_at->format('H:i')
            ];
        });

        return response()->json($history->values());
    });

    Route::get('/routines', function (Request $request) {
        $foyer = getCurrentFoyer($request);

        if (!$foyer) {
            return response()->json(['error' => 'Foyer introuvable'], 404);
        }

        $routines = Routine::where('foyer_id', $foyer->id)->get();

        return response()->json($routines);
    });

    Route::post('/routines', function (Request $request) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $validated = $request->validate([
            'name'             => 'required|string|max:255',
            'trigger_type'     => 'required|in:temperature,humidity,time',
            'trigger_operator' => 'required|in:<,>,=',
            'trigger_value'    => 'required|numeric',
            'action_payload'   => 'required|array',
            'is_active'        => 'boolean'
        ]);

        $validated['foyer_id'] = $foyer->id;

        if (!isset($validated['is_active'])) {
            $validated['is_active'] = true;
        }

        $routine = Routine::create($validated);

        return response()->json(['message' => 'Routine créée', 'data' => $routine], 201);
    });

    Route::put('/routines/{id}', function (Request $request, $id) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $routine = Routine::where('id', $id)->where('foyer_id', $foyer->id)->first();
        if (!$routine) return response()->json(['error' => 'Routine introuvable'], 404);

        $validated = $request->validate([
            'name'             => 'sometimes|string|max:255',
            'trigger_type'     => 'sometimes|in:temperature,humidity,time',
            'trigger_operator' => 'sometimes|in:<,>,=',
            'trigger_value'    => 'sometimes|numeric',
            'action_payload'   => 'sometimes|array',
            'is_active'        => 'sometimes|boolean'
        ]);

        $routine->update($validated);

        if (isset($validated['is_active']) && $validated['is_active'] === false) {
            $device = Device::where('name', 'Bandeau Salon')->where('foyer_id', $foyer->id)->first();
            if ($device) {
                $device->update(['is_on' => false]);
            }
        }

        return response()->json(['message' => 'Routine mise à jour', 'data' => $routine]);
    });

    Route::delete('/routines/{id}', function (Request $request, $id) {
        $foyer = getCurrentFoyer($request);
        if (!$foyer) return response()->json(['error' => 'Foyer introuvable'], 404);

        $routine = Routine::where('id', $id)->where('foyer_id', $foyer->id)->first();
        if (!$routine) return response()->json(['error' => 'Routine introuvable'], 404);

        $routine->delete();

        return response()->json(['message' => 'Routine supprimée']);
    });
});

Route::post('/sensor-data', function (Request $request) {
    $foyer = getCurrentFoyer($request);
    if (!$foyer) return response()->json(['error' => 'Non autorisé. Hardware Token invalide.'], 401);

    $request->validate([
        'temperature' => 'required|numeric',
        'humidity'    => 'required|numeric',
    ]);

    $mesure = Measurement::create([
        'foyer_id'    => $foyer->id,
        'temperature' => $request->input('temperature'),
        'humidity'    => $request->input('humidity'),
    ]);

    $routines = Routine::where('foyer_id', $foyer->id)->where('is_active', true)->get();
    $currentHour = (float) Carbon::now()->format('H.i');

    $device = Device::where('name', 'Bandeau Salon')->where('foyer_id', $foyer->id)->first();
    $isAnyConditionMet = false;

    if ($device && $routines->count() > 0) {
        foreach ($routines as $routine) {
            $conditionMet = false;

            $valueToCheck = match($routine->trigger_type) {
                'temperature' => $mesure->temperature,
                'humidity'    => $mesure->humidity,
                'time'        => $currentHour,
                default       => null
            };

            if ($valueToCheck !== null) {
                if ($routine->trigger_operator === '>' && $valueToCheck > $routine->trigger_value) $conditionMet = true;
                if ($routine->trigger_operator === '<' && $valueToCheck < $routine->trigger_value) $conditionMet = true;
                if ($routine->trigger_operator === '=' && $valueToCheck == $routine->trigger_value) $conditionMet = true;
            }

            if ($conditionMet) {
                $isAnyConditionMet = true;

                if (!$routine->last_triggered_at || $routine->last_triggered_at->diffInMinutes(\Carbon\Carbon::now()) >= 1) {
                    $device->update($routine->action_payload);
                    $routine->update(['last_triggered_at' => Carbon::now()]);
                }
            }
        }

        if (!$isAnyConditionMet && $device->is_on) {
            $device->update(['is_on' => false]);
        }
    }

    return response()->json(['message' => 'Données sauvegardées et routines évaluées !'], 201);
});

Route::get('/esp-led-state', function (Request $request) {
    $foyer = getCurrentFoyer($request);
    if (!$foyer) return response()->json(['error' => 'Non autorisé.'], 401);

    $device = Device::firstOrCreate(
        ['name' => 'Bandeau Salon', 'foyer_id' => $foyer->id],
        ['is_on' => false, 'brightness' => 100, 'color_hex' => '#FFFFFF']
    );
    return response()->json($device);
});

Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    $user = User::where('email', $request->email)->first();

    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Identifiants incorrects'], 401);
    }

    $token = $user->createToken('domotique-token')->plainTextToken;

    return response()->json(['token' => $token, 'user' => $user]);
});

Route::post('/register', function (Request $request) {
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users',
        'password' => 'required|min:6',
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password)
    ]);

    $foyer = Foyer::create([
        'name' => 'Foyer de ' . $user->name,
        'hardware_token' => 'foyer_' . Str::random(24),
    ]);

    $user->foyers()->attach($foyer->id, ['role' => 'admin']);

    $token = $user->createToken('domotique-token')->plainTextToken;

    return response()->json(['token' => $token, 'user' => $user], 201);
});

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/foyers', function (Request $request) {
        return response()->json($request->user()->foyers);
    });

    Route::post('/foyers', function (Request $request) {
        $request->validate([
            'name' => 'required|string|max:255'
        ]);

        $foyer = Foyer::create([
            'name' => $request->name,
            'hardware_token' => 'foyer_' . Str::random(24),
        ]);

        $request->user()->foyers()->attach($foyer->id, ['role' => 'admin']);

        return response()->json([
            'message' => 'Foyer créé avec succès',
            'data' => $foyer
        ], 201);
    });
});
