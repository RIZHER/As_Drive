<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;

trait HasRoles
{
    /**
     * Relasi User ke Roles
     */
    public function roles(): BelongsToMany
    {
        return $this->belongsToMany(Role::class);
    }

    /**
     * Cek apakah User memiliki Role tertentu
     * Contoh: $user->hasRole('superadmin')
     */
    public function hasRole($role): bool
    {
        if (is_string($role)) {
            return $this->roles->contains('name', $role);
        }

        return !! $role->intersect($this->roles)->count();
    }

    /**
     * Cek apakah User memiliki Permission tertentu lewat Role-nya
     * Contoh: $user->hasPermission('group.drive')
     */
    public function hasPermission(string $permission): bool
    {
        // Mencari di dalam semua role yang dimiliki user,
        // apakah ada yang terhubung ke permission dengan nama tersebut
        return $this->roles()->whereHas('permissions', function ($query) use ($permission) {
            $query->where('name', $permission);
        })->exists();
    }

    /**
     * Alias untuk hasPermission agar mirip dengan Laravel Gate/Spatie
     */
    public function canDo(string $permission): bool
    {
        return $this->hasPermission($permission);
    }
}
