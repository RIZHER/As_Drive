<?php

namespace App\Http\Controllers\Management;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('Management/Users/Index', [
            'users' => User::with('roles')->latest()->get(),
            'roles' => Role::all(),
        ]);
    }

    public function toggleActive(User $user)
    {
        $user->is_active = !$user->is_active;
        $user->save();

        return back()->with('message', 'Status user berhasil diperbarui');
    }

    public function updateRoles(Request $request, User $user)
    {
        // dd($request, $user);

        $request->validate([
            'role_ids'   => 'required|array',
            'role_ids.*' => 'exists:roles,id',
        ]);
        $user->roles()->sync($request->role_ids);

        return back()->with('success', 'Role user berhasil diperbarui');
    }
}
