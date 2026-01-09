<?php

namespace App\Http\Controllers\Management;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\Permission;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoleController extends Controller
{
    public function index()
    {
        return Inertia::render('Management/Role/Index', [
            'roles' => Role::with('permissions')->withCount('permissions')->get(),
            'allPermissions' => Permission::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:roles,name',
            'label' => 'required',
        ]);

        Role::create($request->only('name', 'label'));

        return back()->with('success', 'Role berhasil dibuat.');
    }

    public function update(Request $request, Role $role)
    {
        $request->validate([
            'name' => "required|unique:roles,name,{$role->id}",
            'label' => 'required',
        ]);

        $role->update($request->only('name', 'label'));

        return back()->with('success', 'Role berhasil diperbarui.');
    }

    public function destroy(Role $role)
    {
        // Hindari menghapus role admin utama jika perlu
        $role->delete();

        return back()->with('success', 'Role berhasil dihapus.');
    }

    public function updatePermissions(Request $request, Role $role)
    {
        // Fitur "Atur": Sinkronisasi array ID permission
        $role->permissions()->sync($request->permission_ids);

        return back()->with('success', 'Hak akses berhasil diperbarui.');
    }
}
