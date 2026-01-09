import React from 'react';
import { usePage, Link } from '@inertiajs/react';
import { Menu, LogOut } from 'lucide-react';
import Sidebar from '@/Components/Sidebar';

// Shadcn Components
import { Button } from "@/Components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
// Tambahkan SheetHeader, SheetTitle, dan SheetDescription ke import
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
    SheetDescription
} from "@/Components/ui/sheet";

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    return (
        <div className="grid min-h-screen w-full md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr] bg-slate-50 dark:bg-slate-950">
            {/* Sidebar Desktop */}
            <aside className="hidden border-r bg-white dark:bg-slate-900 md:block sticky top-0 h-screen overflow-y-auto">
                <Sidebar />
            </aside>

            <div className="flex flex-col">
                {/* Header */}
                <header className="flex h-16 items-center gap-4 border-b bg-white dark:bg-slate-900 px-4 lg:px-6 sticky top-0 z-10 shadow-sm">
                    {/* Mobile Menu Trigger */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[280px] p-0">
                            {/* Tambahkan Header untuk Aksesibilitas agar Error Hilang */}
                            <SheetHeader className="sr-only">
                                <SheetTitle>Navigation Menu</SheetTitle>
                                <SheetDescription>
                                    As_Drive mobile navigation menu
                                </SheetDescription>
                            </SheetHeader>

                            <Sidebar />
                        </SheetContent>
                    </Sheet>

                    <div className="w-full flex-1">
                        {header && (
                            <div className="text-lg font-semibold tracking-tight">
                                {header}
                            </div>
                        )}
                    </div>

                    {/* User Profile */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800">
                                <span className="flex h-full w-full items-center justify-center text-sm font-bold text-primary">
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 mt-2">
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">{user.name}</p>
                                    <p className="text-xs leading-none text-muted-foreground italic">{user.email}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild className="text-destructive focus:text-destructive cursor-pointer">
                                <Link href={route('logout')} method="post" as="button" className="w-full text-left flex items-center">
                                    <LogOut className="mr-2 h-4 w-4" /> Log out
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </header>

                {/* Content Area - Menambahkan overflow-x-hidden untuk mencegah scroll dashboard yang rusak */}
                <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
