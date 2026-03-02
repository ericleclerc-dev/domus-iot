<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Foyer;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::create([
            'name' => 'Eric',
            'email' => 'eric@test.com',
            'password' => Hash::make('password123'),
        ]);

        $foyer = Foyer::create([
            'name' => 'Domicile de Eric',
            'hardware_token' => 'foyer_' . Str::random(24),
        ]);

        $user->foyers()->attach($foyer->id, ['role' => 'admin']);

        $token = $user->createToken('domotique-token')->plainTextToken;

        $this->command->info('Base de données repeuplée');
        $this->command->info('Email : eric@test.com');
        $this->command->info('Foyer : ' . $foyer->name);
        $this->command->info('TOKEN NEXT.js');
        $this->command->warn($token);
    }
}
