import React, { useState, useEffect, memo } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    HardDrive,
    Users2,
    UserCircle,
    FolderLock,
    Settings,
    ShieldCheck,
    ChevronRight,
    Users,
    Lock,
    Key
} from 'lucide-react';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/Components/ui/collapsible";

const menuItems = [
    {
        group: "Main",
        permission: 'dashboard',
        items: [
            { label: 'Dashboard', href: 'dashboard', icon: LayoutDashboard },
        ]
    },
    {
        group: "Storage",
        items: [
            { label: 'Private Drive',permission: 'private.drive', href: 'private.index', icon: FolderLock },
            { label: 'Group Drive', permission: 'grup.drive', href: 'group.index', icon: Users2 },
            { label: 'Client Portal',permission: 'client.portal', href: 'portal.index', icon: UserCircle },
        ]
    },
    {
        group: "User Management",
        permission: 'user.manage',
        items: [
            {
                label: 'Administration',
                icon: ShieldCheck,
                subItems: [
                    { label: 'Users List', permission: 'user.manage', href: 'users.index', icon: Users },
                    { label: 'Roles', permission: 'user.manage', href: 'roles.index', icon: Lock },
                    { label: 'Permissions', permission: 'user.manage', href: 'permissions.index', icon: Key },
                ]
            },
        ]
    },
    {
        group: "System",
        items: [
            { label: 'Settings', href: 'profile.edit', icon: Settings },
        ]
    }
];

const NavItem = memo(({ item }) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const Icon = item.icon;
    const isParentActive = hasSubItems && item.subItems.some(
        sub => sub.href !== '#' && route().current(sub.href)
    );
    const [isOpen, setIsOpen] = useState(isParentActive);
    const isSingleActive = !hasSubItems && item.href !== '#' && route().current(item.href);

    useEffect(() => {
        if (isParentActive) {
            setIsOpen(true);
        }
    }, [isParentActive]);

    if (!hasSubItems) {
        return (
            <Link
                href={item.href === '#' ? '#' : route(item.href)}
                preserveState
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-200 group ${
                    isSingleActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary'
                }`}
            >
                <Icon className={`h-4 w-4 shrink-0 ${isSingleActive ? 'text-primary' : 'group-hover:text-primary'}`} />
                <span>{item.label}</span>
            </Link>
        );
    }

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <CollapsibleTrigger asChild>
                <button
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-all duration-200 ${
                        isParentActive
                            ? 'bg-primary/10 text-primary font-bold shadow-sm'
                            : 'text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary'
                    }`}
                >
                    <div className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 shrink-0 ${isParentActive ? 'text-primary' : ''}`} />
                        <span>{item.label}</span>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-90" : ""} ${isParentActive ? 'text-primary' : ''}`} />
                </button>
            </CollapsibleTrigger>

            <CollapsibleContent className="ml-4 mt-1 border-l-2 border-slate-200 dark:border-slate-800 pl-2 space-y-1 overflow-hidden">
                {item.subItems.map((sub) => {
                    const isChildActive = sub.href !== '#' && route().current(sub.href);
                    return (
                        <Link
                            key={sub.label}
                            href={sub.href === '#' ? '#' : route(sub.href)}
                            preserveState
                            preserveScroll
                            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                                isChildActive
                                    ? 'text-primary font-bold'
                                    : 'text-muted-foreground hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800/50'
                            }`}
                        >
                            {sub.icon && <sub.icon className={`h-3.5 w-3.5 ${isChildActive ? 'text-primary' : ''}`} />}
                            <span>{sub.label}</span>
                        </Link>
                    );
                })}
            </CollapsibleContent>
        </Collapsible>
    );
});

export default function Sidebar() {
    const { auth } = usePage().props;
    const userRoles = auth.roles || [];
    const userPermissions = auth.permissions || [];

    return (
        <div className="flex h-full flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
            {/* Logo Section */}
            <div className="flex h-[64px] items-center px-6 border-b border-slate-100 dark:border-slate-800">
                <Link href="/" className="flex items-center gap-3 font-bold text-xl text-primary tracking-tight">
                    <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg shadow-lg shadow-primary/20">
                        <HardDrive className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                        As_Drive
                    </span>
                </Link>
            </div>

            {/* Navigation Section */}
            <div className="flex-1 px-4 py-6 space-y-8 overflow-y-auto scrollbar-hide">
                {menuItems.map((group, index) => {

                    // 1. Filter Grup berdasarkan Permission
                    if (group.permission && !userPermissions.includes(group.permission)) {
                        return null;
                    }

                    const filteredItems = group.items.filter(item => {
                        // Jika item punya batasan permission, cek ke array user
                        if (item.permission && !userPermissions.includes(item.permission)) {
                            return false;
                        }

                        // Khusus untuk menu dengan subItems (Collapsible)
                        if (item.subItems) {
                             // Saring subItems yang juga punya permission masing-masing
                             item.subItems = item.subItems.filter(sub =>
                                !sub.permission || userPermissions.includes(sub.permission)
                             );
                             // Jika sub-menu habis setelah difilter, sembunyikan menu utamanya
                             return item.subItems.length > 0;
                        }

                        return true;
                    });

                    if (filteredItems.length === 0) return null;

                    return (
                        <div key={index} className="space-y-3">
                            <h4 className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400/80">
                                {group.group}
                            </h4>
                            <nav className="grid gap-1">
                                {filteredItems.map((item) => (
                                    <NavItem key={item.label} item={item} />
                                ))}
                            </nav>
                        </div>
                    );
                })}
            </div>

            {/* Footer Section */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Security Active</span>
                            <span className="text-[9px] text-slate-500 uppercase tracking-tighter">Enterprise Plan</span>
                        </div>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full w-[85%] bg-primary rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
