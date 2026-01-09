import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Progress } from "@/Components/ui/progress";
import { Badge } from "@/Components/ui/badge";
import { HardDrive, Mail, Calendar, ShieldCheck, Share2 } from "lucide-react";

export default function Edit({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;
    const roles = usePage().props.auth.roles;

    return (
        <AuthenticatedLayout header="My Profile">
            <Head title="Profile" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto pb-10">
                {/* KOLOM KIRI: INFO AKUN */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="overflow-hidden border-none shadow-lg bg-white dark:bg-slate-900">
                        {/* Header Biru dengan Logo */}
                        <div className="h-32 bg-primary flex flex-col items-center justify-center p-4 relative">
                            <div className="flex items-center gap-2 text-white/90 mb-8">
                                <HardDrive className="h-6 w-6" />
                                <span className="font-bold tracking-wider text-lg">
                                    As_Drive
                                </span>
                            </div>
                        </div>

                        {/* Avatar Area - Diperbaiki agar tidak menabrak teks */}
                        <CardContent className="relative pt-0 px-6 pb-8">
                            <div className="flex justify-center">
                                <div className="-mt-14 mb-4">
                                    <div className="h-28 w-28 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-4xl font-bold text-primary shadow-md">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                            </div>

                            {/* Info User */}
                            <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold tracking-tight">
                                    {user.name}
                                </h3>
                                <p className="text-sm text-muted-foreground font-medium">
                                    {user.email}
                                </p>
                                <div className="pt-1">
                                    {/* Mengakses indeks ke-0 karena roles adalah array: ['Super Administrator'] */}
                                    {roles && roles.length > 0 ? (
                                        <Badge
                                            variant="secondary"
                                            className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-slate-100 text-slate-600"
                                        >
                                            {roles[0]}
                                        </Badge>
                                    ) : (
                                        <Badge
                                            variant="secondary"
                                            className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-slate-100 text-slate-600"
                                        >
                                            No Role
                                        </Badge>
                                    )}
                                </div>
                            </div>

                            {/* Detail Kontak */}
                            <div className="mt-8 space-y-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                                <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                                    <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-md">
                                        <Mail className="h-4 w-4" />
                                    </div>
                                    <span>{user.email}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                                    <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-md">
                                        <Calendar className="h-4 w-4" />
                                    </div>
                                    <span>
                                        Joined{" "}
                                        {new Date(
                                            user.created_at
                                        ).toLocaleDateString("id-ID", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </span>
                                </div>
                            </div>

                            {/* Tombol Aksi (Dialog Popups) */}
                            <div className="mt-8 grid grid-cols-1 gap-3">
                                <UpdateProfileInformationForm
                                    user={user}
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                />
                                <UpdatePasswordForm />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* KOLOM KANAN: STORAGE & STATISTICS */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Storage Progress */}
                    <Card className="shadow-sm border-slate-200 dark:border-slate-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600">
                                    <HardDrive className="h-5 w-5" />
                                </div>
                                <div>
                                    <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-100">
                                        Internal Storage
                                    </CardTitle>
                                    <p className="text-xs text-muted-foreground">
                                        HDD Eksternal - Production A
                                    </p>
                                </div>
                            </div>
                            <Badge className="bg-blue-600">Active</Badge>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <p className="text-3xl font-bold">
                                            1.2{" "}
                                            <span className="text-sm font-medium text-muted-foreground text-slate-400">
                                                TB
                                            </span>
                                        </p>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter text-slate-400">
                                            Used from 2.0 TB Total
                                        </p>
                                    </div>
                                    <span className="text-sm font-bold text-blue-600">
                                        60%
                                    </span>
                                </div>
                                <Progress
                                    value={60}
                                    className="h-3 bg-slate-100"
                                />

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Share2 className="h-4 w-4 text-slate-400" />
                                            <span className="text-[10px] font-bold uppercase text-slate-400">
                                                Shared Links
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold">
                                            142
                                        </p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50">
                                        <div className="flex items-center gap-2 mb-2">
                                            <ShieldCheck className="h-4 w-4 text-slate-400" />
                                            <span className="text-[10px] font-bold uppercase text-slate-400">
                                                Secured Files
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold">
                                            892
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Danger Zone */}
                    <Card className="border-destructive/20 bg-destructive/5 shadow-none">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="space-y-1 text-center md:text-left">
                                    <h4 className="font-bold text-destructive flex items-center justify-center md:justify-start gap-2">
                                        Danger Zone
                                    </h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Deleting your account will remove all
                                        production metadata. This action is
                                        irreversible.
                                    </p>
                                </div>
                                <DeleteUserForm />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
