"use client";

import React from "react";
import { usePage, Link } from "@inertiajs/react";
import { Menu, Sun, Moon, Monitor, LogOut } from "lucide-react";
import Sidebar from "@/Components/Sidebar";
import { useTheme } from "@/Components/theme-provider";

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

import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/Components/ui/sheet";

export default function AuthenticatedLayout({ header, children }) {
    const { theme, setTheme } = useTheme();
    const user = usePage().props.auth.user;

    return (
        <div className="grid min-h-screen w-full md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-100">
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
                            <Button
                                variant="outline"
                                size="icon"
                                className="shrink-0 md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[280px] p-0">
                            <SheetHeader className="sr-only">
                                <SheetTitle>Navigation Menu</SheetTitle>
                                <SheetDescription>
                                    Mobile navigation menu
                                </SheetDescription>
                            </SheetHeader>
                            <Sidebar />
                        </SheetContent>
                    </Sheet>

                    <div className="w-full flex-1">
                        {header && (
                            <div className="text-lg font-semibold tracking-tight uppercase">
                                {header}
                            </div>
                        )}
                    </div>

                    {/* User Profile Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="relative h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 focus-visible:ring-0"
                            >
                                <span className="flex h-full w-full items-center justify-center text-sm font-bold text-primary">
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="w-64 mt-2 p-2"
                        >
                            <DropdownMenuLabel className="font-normal px-2 py-1.5">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                        {user.name}
                                    </p>
                                    <p className="text-xs leading-none text-muted-foreground italic">
                                        {user.email}
                                    </p>
                                </div>
                            </DropdownMenuLabel>

                            <DropdownMenuSeparator />

                            {/* THEME SELECTOR ROW (Icon Row 3 Icons) */}
                            <div className="px-2 py-2">
                                <p className="text-[10px] font-medium text-muted-foreground uppercase mb-2 ml-1 tracking-wider">
                                    Appearance
                                </p>
                                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
                                    <button
                                        onClick={() => setTheme("light")}
                                        className={`flex-1 flex items-center justify-center py-1.5 rounded-[calc(var(--radius)-4px)] transition-all ${
                                            theme === "light"
                                                ? "bg-white dark:bg-slate-700 shadow-sm text-primary"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <Sun className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => setTheme("dark")}
                                        className={`flex-1 flex items-center justify-center py-1.5 rounded-[calc(var(--radius)-4px)] transition-all ${
                                            theme === "dark"
                                                ? "bg-white dark:bg-slate-700 shadow-sm text-primary"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <Moon className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => setTheme("system")}
                                        className={`flex-1 flex items-center justify-center py-1.5 rounded-[calc(var(--radius)-4px)] transition-all ${
                                            theme === "system"
                                                ? "bg-white dark:bg-slate-700 shadow-sm text-primary"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <Monitor className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                                asChild
                                className="p-0 focus:bg-transparent"
                            >
                                <Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors font-semibold shadow-sm rounded-md"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Log out</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </header>

                <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
                    <div className="max-w-9xl mx-auto">{children}</div>
                </main>
            </div>
        </div>
    );
}
