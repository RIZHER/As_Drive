"use client";

import * as React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    ArrowUpDown,
    ChevronDown,
    Loader2,
    PlusCircle,
    Shield,
    Settings2,
    Trash2,
    Search,
    AlertCircle,
    Edit2,
    CheckCircle2,
} from "lucide-react";

import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Checkbox } from "@/Components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";

export default function Index({ roles, allPermissions }) {
    // --- STATES ---
    const [isRoleModalOpen, setIsRoleModalOpen] = React.useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const [isPermissionModalOpen, setIsPermissionModalOpen] =
        React.useState(false);

    const [selectedRole, setSelectedRole] = React.useState(null);
    const [mode, setMode] = React.useState("create"); // "create" atau "edit"

    const [sorting, setSorting] = React.useState([]);
    const [columnFilters, setColumnFilters] = React.useState([]);
    const [columnVisibility, setColumnVisibility] = React.useState({});

    // --- FORMS ---
    const roleForm = useForm({
        name: "",
        label: "",
    });

    const permissionForm = useForm({
        permission_ids: [],
    });

    // --- LOGIC ACTIONS ---

    const closeRoleModal = () => {
        setIsRoleModalOpen(false);
        roleForm.reset();
        roleForm.clearErrors();
        setSelectedRole(null);
    };

    const openAddModal = () => {
        setMode("create");
        roleForm.reset();
        setIsRoleModalOpen(true);
    };

    const openEditModal = (role) => {
        setMode("edit");
        setSelectedRole(role);
        roleForm.setData({
            name: role.name,
            label: role.label,
        });
        setIsRoleModalOpen(true);
    };

    const submitRole = (e) => {
        e.preventDefault();
        if (mode === "create") {
            roleForm.post(route("roles.store"), {
                onSuccess: () => closeRoleModal(),
            });
        } else {
            roleForm.patch(route("roles.update", selectedRole.id), {
                onSuccess: () => closeRoleModal(),
            });
        }
    };

    // --- PERMISSIONS LOGIC (FIXED) ---
    const openPermissionModal = (role) => {
        setSelectedRole(role);
        // Memastikan data dipetakan dengan benar sebelum modal dibuka
        const currentPermissionIds = Array.isArray(role.permissions)
            ? role.permissions.map((p) => p.id)
            : [];

        permissionForm.setData("permission_ids", currentPermissionIds);
        setIsPermissionModalOpen(true);
    };

    const togglePermission = (permId) => {
        const currentIds = [...permissionForm.data.permission_ids];
        const index = currentIds.indexOf(permId);

        if (index === -1) {
            currentIds.push(permId);
        } else {
            currentIds.splice(index, 1);
        }

        permissionForm.setData("permission_ids", currentIds);
    };

    const submitPermissions = (e) => {
        e.preventDefault();
        permissionForm.patch(
            route("roles.update-permissions", selectedRole.id),
            {
                preserveScroll: true,
                onSuccess: () => setIsPermissionModalOpen(false),
            }
        );
    };

    // --- DELETE LOGIC ---
    const openDeleteModal = (role) => {
        setSelectedRole(role);
        setIsDeleteModalOpen(true);
    };

    const submitDelete = () => {
        roleForm.delete(route("roles.destroy", selectedRole.id), {
            onSuccess: () => setIsDeleteModalOpen(false),
        });
    };

    // --- TABLE COLUMNS ---
    const SortableHeader = ({ column, title }) => (
        <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-4 hover:bg-transparent font-bold text-slate-700 dark:text-slate-300"
        >
            {title} <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

    const columns = [
        {
            accessorKey: "label",
            header: ({ column }) => (
                <SortableHeader column={column} title="Role & Identifier" />
            ),
            cell: ({ row }) => (
                <div className="flex items-center gap-3 min-w-[200px]">
                    <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Shield className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col truncate">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {row.original.label}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                            {row.original.name}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "permissions_count",
            header: ({ column }) => (
                <SortableHeader column={column} title="Permissions" />
            ),
            cell: ({ row }) => (
                <Badge
                    variant="outline"
                    className="bg-primary/5 text-primary border-primary/20"
                >
                    {row.original.permissions_count || 0} Akses
                </Badge>
            ),
        },
        {
            id: "actions",
            header: () => (
                <div className="text-right pr-4 font-bold text-slate-700 dark:text-slate-300 me-10 md:me-0">
                    Aksi
                </div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-end gap-2 pr-4">
                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 border-none transition-all text-amber-600 bg-amber-50 hover:!bg-amber-100 dark:bg-orange-500/10 dark:text-orange-400 dark:hover:!bg-orange-500/20"
                        onClick={() => openEditModal(row.original)}
                    >
                        <Edit2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold">
                            Edit Role
                        </span>
                    </Button>
                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 border-none transition-all text-emerald-600 bg-emerald-50 hover:!bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:!bg-emerald-500/20"
                        onClick={() => openPermissionModal(row.original)}
                    >
                        <Settings2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold">
                            Edit Akses
                        </span>
                    </Button>
                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 border-none transition-all text-destructive bg-destructive/10 hover:!bg-destructive/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:!bg-red-500/20"
                        onClick={() => openDeleteModal(row.original)}
                    >
                        <Trash2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold">
                            Hapus
                        </span>
                    </Button>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data: roles,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        state: { sorting, columnFilters, columnVisibility },
        initialState: { pagination: { pageSize: 5 } },
    });

    return (
        <AuthenticatedLayout header="Role Management">
            <Head title="Roles" />

            <div className="w-full max-w-7xl mx-auto space-y-4 pb-10">
                {/* TOOLBAR */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Cari nama role..."
                            value={
                                table.getColumn("label")?.getFilterValue() ?? ""
                            }
                            onChange={(e) =>
                                table
                                    .getColumn("label")
                                    ?.setFilterValue(e.target.value)
                            }
                            className="pl-10 bg-white dark:bg-slate-900 shadow-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="bg-white dark:bg-slate-900 shadow-sm"
                                >
                                    Kolom{" "}
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                {table
                                    .getAllColumns()
                                    .filter((col) => col.getCanHide())
                                    .map((column) => (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(v) =>
                                                column.toggleVisibility(!!v)
                                            }
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button
                            onClick={openAddModal}
                            className="gap-2 shadow-sm shrink-0 font-bold px-5"
                        >
                            <PlusCircle className="h-4 w-4" />{" "}
                            <span className="hidden md:inline">Role Baru</span>
                        </Button>
                    </div>
                </div>

                {/* TABLE CONTAINER */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden max-w-[calc(100vw-2rem)] sm:max-w-full">
                    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200">
                        <Table className="w-full sm:table-auto">
                            <TableHeader className="bg-slate-50/50 dark:bg-slate-800/50">
                                {table.getHeaderGroups().map((hg) => (
                                    <TableRow key={hg.id}>
                                        {hg.headers.map((header) => (
                                            <TableHead
                                                key={header.id}
                                                className="px-6 py-4 font-bold"
                                            >
                                                {flexRender(
                                                    header.column.columnDef
                                                        .header,
                                                    header.getContext()
                                                )}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableHeader>
                            <TableBody>
                                {table.getRowModel().rows?.length ? (
                                    table.getRowModel().rows.map((row) => (
                                        <TableRow
                                            key={row.id}
                                            className="transition-colors hover:bg-slate-100/50 dark:hover:bg-slate-800/10"
                                        >
                                            {row
                                                .getVisibleCells()
                                                .map((cell) => (
                                                    <TableCell
                                                        key={cell.id}
                                                        className="px-6 py-4 whitespace-nowrap"
                                                    >
                                                        {flexRender(
                                                            cell.column
                                                                .columnDef.cell,
                                                            cell.getContext()
                                                        )}
                                                    </TableCell>
                                                ))}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={columns.length}
                                            className="h-24 text-center text-muted-foreground italic"
                                        >
                                            Tidak ada data role ditemukan.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                {/* PAGINATION */}
                <div className="flex items-center justify-between py-2">
                    <div className="text-xs text-muted-foreground italic">
                        Menampilkan {table.getRowModel().rows.length} dari{" "}
                        {roles.length} role.
                    </div>
                    <div className="flex space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>

            {/* MODAL: TAMBAH / EDIT ROLE */}
            <Dialog
                open={isRoleModalOpen}
                onOpenChange={(v) => !v && closeRoleModal()}
            >
                <DialogContent className="max-w-[90vw] md:max-w-[500px] rounded-lg p-0 overflow-hidden border-none shadow-2xl">
                    <div className="bg-white dark:bg-slate-900 p-6">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold">
                                {mode === "edit"
                                    ? `Edit Role: ${selectedRole?.label}`
                                    : "Buat Role Baru"}
                            </DialogTitle>
                            <DialogDescription>
                                {mode === "edit"
                                    ? "Perbarui informasi detail untuk role ini."
                                    : "Tentukan nama dan slug unik untuk tingkatan akses baru."}
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={submitRole} className="space-y-5 py-6">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="label"
                                    className="font-semibold"
                                >
                                    Nama Role (Label)
                                </Label>
                                <Input
                                    id="label"
                                    placeholder="Contoh: Manager"
                                    value={roleForm.data.label}
                                    onChange={(e) =>
                                        roleForm.setData(
                                            "label",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                                {roleForm.errors.label && (
                                    <p className="text-xs text-destructive font-medium">
                                        {roleForm.errors.label}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="name" className="font-semibold">
                                    ID Unik (Slug)
                                </Label>
                                <Input
                                    id="name"
                                    placeholder="contoh: manager-operasional"
                                    value={roleForm.data.name}
                                    onChange={(e) =>
                                        roleForm.setData(
                                            "name",
                                            e.target.value
                                                .toLowerCase()
                                                .replace(/\s+/g, "-")
                                        )
                                    }
                                    required
                                />
                                {roleForm.errors.name && (
                                    <p className="text-xs text-destructive font-medium">
                                        {roleForm.errors.name}
                                    </p>
                                )}
                            </div>
                            <DialogFooter className="flex-col-reverse sm:flex-row gap-2 pt-4">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-full"
                                    onClick={closeRoleModal}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={roleForm.processing}
                                    className="w-full font-bold"
                                >
                                    {roleForm.processing ? (
                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    ) : mode === "edit" ? (
                                        "Simpan Perubahan"
                                    ) : (
                                        "Buat Role"
                                    )}
                                </Button>
                            </DialogFooter>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>

            {/* MODAL: PERMISSIONS (ATUR) */}
            <Dialog
                open={isPermissionModalOpen}
                onOpenChange={setIsPermissionModalOpen}
            >
                <DialogContent className="max-w-[90vw] md:max-w-[700px] rounded-lg p-0 overflow-hidden border-none shadow-2xl">
                    <div className="bg-white dark:bg-slate-900 p-6">
                        <DialogHeader className="mb-4">
                            <DialogTitle className="text-xl font-bold text-left">
                                Hak Akses: {selectedRole?.label}
                            </DialogTitle>
                            <DialogDescription className="text-left italic text-xs">
                                Pilih akses spesifik untuk pengguna dengan
                                tingkatan ini.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={submitPermissions}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 max-h-[50vh] overflow-y-auto px-1 scrollbar-thin scrollbar-thumb-slate-200">
                                {allPermissions &&
                                    allPermissions.map((perm) => (
                                        <div
                                            key={perm.id}
                                            className="flex items-center space-x-3 rounded-xl border p-4 hover:bg-primary/5 transition-colors cursor-pointer group"
                                            onClick={() =>
                                                togglePermission(perm.id)
                                            }
                                        >
                                            <Checkbox
                                                checked={permissionForm.data.permission_ids.includes(
                                                    perm.id
                                                )}
                                                onCheckedChange={() =>
                                                    togglePermission(perm.id)
                                                }
                                                // Penting: Hentikan propagasi agar tidak trigger onClick div dua kali
                                                onClick={(e) =>
                                                    e.stopPropagation()
                                                }
                                                className="border-primary/50 data-[state=checked]:bg-primary"
                                            />
                                            <div className="grid gap-1 leading-none">
                                                <Label className="text-sm font-bold leading-none cursor-pointer group-hover:text-primary transition-colors">
                                                    {perm.label || perm.name}
                                                </Label>
                                                <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-tighter">
                                                    {perm.name}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                            <DialogFooter className="pt-6 flex-col sm:flex-row gap-2">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-full sm:w-auto"
                                    onClick={() =>
                                        setIsPermissionModalOpen(false)
                                    }
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={permissionForm.processing}
                                    className="w-full sm:w-auto font-bold px-8"
                                >
                                    {permissionForm.processing ? (
                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    ) : (
                                        "Sinkronisasi Akses"
                                    )}
                                </Button>
                            </DialogFooter>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>

            {/* MODAL: DELETE CONFIRMATION */}
            <Dialog
                open={isDeleteModalOpen}
                onOpenChange={setIsDeleteModalOpen}
            >
                <DialogContent className="max-w-[90vw] md:max-w-[400px] rounded-lg p-6">
                    <DialogHeader>
                        <div className="flex flex-row items-center justify-center gap-2 mb-2 text-destructive w-full">
                            <AlertCircle className="h-6 w-6" />
                            <DialogTitle className="text-lg">
                                Hapus Role?
                            </DialogTitle>
                            <DialogDescription></DialogDescription>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Anda akan menghapus role{" "}
                            <strong>{selectedRole?.label}</strong>. Pengguna
                            dengan role ini akan kehilangan aksesnya. Tindakan
                            ini bersifat permanen.
                        </div>
                    </DialogHeader>
                    <DialogFooter className="flex-col-reverse sm:flex-row gap-2 pt-6">
                        <Button
                            variant="secondary"
                            className="w-full sm:w-auto"
                            onClick={() => setIsDeleteModalOpen(false)}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            className="w-full sm:w-auto font-bold"
                            onClick={submitDelete}
                            disabled={roleForm.processing}
                        >
                            {roleForm.processing ? (
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            ) : (
                                "Ya, Hapus Role"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
