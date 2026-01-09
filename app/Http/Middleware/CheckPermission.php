<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPermission
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next, string $permission): Response
    {
        // Jika user belum login atau tidak punya permission yang diminta
        if (!$request->user() || !$request->user()->hasPermission($permission)) {
            // Kita lempar ke error 403 (Forbidden)
            abort(403, 'Anda tidak memiliki izin akses untuk: ' . $permission);
        }

        return $next($request);
    }
}
