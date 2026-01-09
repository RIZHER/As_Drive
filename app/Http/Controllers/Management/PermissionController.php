<?php

namespace App\Http\Controllers\Management;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PermissionController extends Controller
{
    public function index()
    {
        return Inertia::render('Management/Permission/Index', [
            'permissions' => Permission::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:permissions,name',
            'label' => 'required',
        ]);

        Permission::create($request->only('name', 'label'));

        return back()->with('success', 'Permission berhasil dibuat.');
    }

    public function update(Request $request, Permission $permission)
    {
        $request->validate([
            'name' => "required|unique:permissions,name,{$permission->id}",
            'label' => 'required',
        ]);

        $permission->update($request->only('name', 'label'));

        return back()->with('success', 'Permission berhasil diperbarui.');
    }

    public function destroy(Permission $permission)
    {
        $permission->delete();

        return back()->with('success', 'Permission berhasil dihapus.');
    }
}
