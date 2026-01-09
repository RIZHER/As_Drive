<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Permission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserRoleSeeder extends Seeder
{
    public function run(): void
    {
        // 1. BUAT ROLE
        $superadminRole = Role::create([
            'name' => 'superadmin',
            'label' => 'Super Administrator'
        ]);

        $adminRole = Role::create([
            'name' => 'admin',
            'label' => 'Administrator'
        ]);

        $clientRole = Role::create([
            'name' => 'client',
            'label' => 'Client'
        ]);

        // 2. BUAT PERMISSION DASAR (Contoh)
        $p1 = Permission::create(['name' => 'user.manage', 'label' => 'Mengelola User']);
        $p2 = Permission::create(['name' => 'file.upload', 'label' => 'Upload File']);
        $p3 = Permission::create(['name' => 'grup.drive', 'label' => 'Grup Drive']);

        // Hubungkan Permission ke Role Superadmin
        $superadminRole->permissions()->attach([$p1->id, $p2->id, $p3->id]);
        $adminRole->permissions()->attach([$p2->id, $p3->id]);

        // 3. BUAT AKUN SUPERADMIN PERTAMA
        $superadmin = User::create([
            'name' => 'Admin Utama',
            'username' => 'superadmin',
            'email' => 'superadmin@asdrive.com',
            'password' => Hash::make('password'),
            'is_active' => true, // Superadmin harus langsung aktif
        ]);

        $admin = User::create([
            'name' => 'Admin Rizher',
            'username' => 'rizher14',
            'email' => 'rizher@asdrive.com',
            'password' => Hash::make('password'),
            'is_active' => true, // Superadmin harus langsung aktif
        ]);

        // Hubungkan User ke Role
        $superadmin->roles()->attach($superadminRole->id);
        $admin->roles()->attach($adminRole->id);

        $this->command->info('Superadmin berhasil dibuat! Email: superadmin@asdrive.com | Pass: password');
    }
}
