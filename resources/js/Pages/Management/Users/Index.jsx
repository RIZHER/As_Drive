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
    AlertCircle,
    Search,
    Settings2,
    User as UserIcon,
} from "lucide-react";

import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Switch } from "@/Components/ui/switch";
import { Input } from "@/Components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/Components/ui/radio-group";
import { Label } from "@/Components/ui/label";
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
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from "@/Components/ui/dialog";

export default function Index({ users, roles }) {
    // Logic form untuk update role
    const { patch, data, setData, processing, reset } = useForm({
        role_ids: [],
    });

    // State untuk Data Table
    const [sorting, setSorting] = React.useState([]);
    const [columnFilters, setColumnFilters] = React.useState([]);
    const [columnVisibility, setColumnVisibility] = React.useState({});

    // State untuk Modals
    const [selectedUser, setSelectedUser] = React.useState(null);
    const [isRoleModalOpen, setIsRoleModalOpen] = React.useState(false);
    const [confirmToggle, setConfirmToggle] = React.useState({
        isOpen: false,
        user: null,
        nextStatus: false,
    });

    // Helper sorting header
    const SortableHeader = ({ column, title, className = "" }) => (
        <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className={`-ml-4 hover:bg-transparent font-bold text-slate-700 dark:text-slate-300 ${className}`}
        >
            {title} <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

    // Aksi Toggle Status
    const executeToggle = () => {
        patch(route("users.toggle", confirmToggle.user.id), {
            preserveScroll: true,
            onSuccess: () =>
                setConfirmToggle({ ...confirmToggle, isOpen: false }),
        });
    };

    // Aksi Buka Modal Role
    const openRoleModal = (user) => {
        setSelectedUser(user);
        const currentIds = user.roles.map((r) => r.id);
        setData("role_ids", currentIds);
        setIsRoleModalOpen(true);
    };

    // Aksi Submit Role
    const submitRole = (e) => {
        e.preventDefault();
        patch(route("users.update-roles", selectedUser.id), {
            preserveScroll: true,
            onSuccess: () => {
                setIsRoleModalOpen(false);
                reset();
            },
        });
    };

    // Definisi Kolom Tabel
    const columns = [
        {
            accessorKey: "name",
            header: ({ column }) => (
                <SortableHeader column={column} title="User" />
            ),
            cell: ({ row }) => (
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-primary/10">
                        <UserIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col truncate">
                        <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                            {row.original.name}
                        </span>
                        <span className="text-xs text-slate-400 truncate">
                            {row.original.email}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "roles",
            header: ({ column }) => (
                <SortableHeader column={column} title="Roles" />
            ),
            cell: ({ row }) => (
                <div className="flex gap-1 flex-wrap">
                    {row.original.roles.length > 0 ? (
                        row.original.roles.map((r) => (
                            <Badge
                                key={r.id}
                                variant="outline"
                                className="border-dashed border-2 border-primary/30 bg-primary/5 text-primary text-[10px] whitespace-nowrap"
                            >
                                {r.label}
                            </Badge>
                        ))
                    ) : (
                        <span className="text-xs text-muted-foreground italic">
                            No Role
                        </span>
                    )}
                </div>
            ),
        },
        {
            accessorKey: "is_active",
            header: ({ column }) => (
                <div className="text-center">
                    <SortableHeader
                        column={column}
                        title="Status"
                        className="ml-0"
                    />
                </div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-center">
                    <Switch
                        checked={Boolean(row.original.is_active)}
                        onCheckedChange={() =>
                            setConfirmToggle({
                                isOpen: true,
                                user: row.original,
                                nextStatus: !row.original.is_active,
                            })
                        }
                    />
                </div>
            ),
        },
        {
            id: "actions",
            header: () => (
                <div className="text-right pr-4 font-bold text-slate-700 dark:text-slate-300">
                    Aksi
                </div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-end pr-4">
                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 gap-2 transition-all border-none text-emerald-700 bg-emerald-50 hover:!bg-emerald-200 dark:bg-indigo-500/20 dark:text-indigo-400 dark:hover:!bg-indigo-500/50"
                        onClick={() => openRoleModal(row.original)}
                    >
                        <Settings2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold">
                            Set Role
                        </span>
                    </Button>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data: users,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        state: { sorting, columnFilters, columnVisibility },
    });

    return (
        <AuthenticatedLayout header="User Management">
            <Head title="Users List" />

            <div className="w-full space-y-4 max-w-7xl mx-auto pb-10">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Cari user..."
                            value={
                                table.getColumn("name")?.getFilterValue() ?? ""
                            }
                            onChange={(event) =>
                                table
                                    .getColumn("name")
                                    ?.setFilterValue(event.target.value)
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
                                    Columns{" "}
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
                    </div>
                </div>

                {/* Sesuai instruksi Anda: Container Tabel dengan Max-Width agar tidak overflow screen */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden max-w-[calc(100vw-2rem)] sm:max-w-full">
                    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200">
                        <Table className="md:w-full table-auto">
                            <TableHeader className="bg-slate-50/50 dark:bg-slate-800/50">
                                {table.getHeaderGroups().map((hg) => (
                                    <TableRow key={hg.id}>
                                        {hg.headers.map((header) => (
                                            <TableHead
                                                key={header.id}
                                                className="px-6 py-4"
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
                                {table.getRowModel().rows.length ? (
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
                                                        className="px-6 py-4"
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
                                            className="h-24 text-center"
                                        >
                                            No results.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between py-2">
                    <div className="text-xs text-muted-foreground italic">
                        Total: {users.length} pengguna.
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

            {/* Modal Konfirmasi Toggle */}
            <Dialog
                open={confirmToggle.isOpen}
                onOpenChange={(open) =>
                    !processing &&
                    setConfirmToggle({ ...confirmToggle, isOpen: open })
                }
            >
                <DialogContent className="max-w-[90vw] md:max-w-[400px] rounded-lg">
                    <DialogHeader>
                        <div className="flex flex-row items-center justify-center gap-2 mb-2 text-warning">
                            <AlertCircle className="h-5 w-5 text-amber-500" />
                            <DialogTitle>Konfirmasi</DialogTitle>
                        </div>
                        <DialogDescription>
                            Ubah status{" "}
                            <strong>{confirmToggle.user?.name}</strong> menjadi
                            <span
                                className={
                                    confirmToggle.nextStatus
                                        ? "text-green-600 font-bold ml-1"
                                        : "text-red-600 font-bold ml-1"
                                }
                            >
                                {confirmToggle.nextStatus
                                    ? "AKTIF"
                                    : "NON-AKTIF"}
                            </span>
                            ?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex-col-reverse sm:flex-row gap-2 pt-4">
                        <Button
                            variant="secondary"
                            onClick={() =>
                                setConfirmToggle({
                                    ...confirmToggle,
                                    isOpen: false,
                                })
                            }
                            disabled={processing}
                        >
                            Batal
                        </Button>
                        <Button
                            variant={
                                confirmToggle.nextStatus
                                    ? "default"
                                    : "destructive"
                            }
                            onClick={executeToggle}
                            disabled={processing}
                        >
                            {processing && (
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            )}{" "}
                            Ya, Ubah
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Modal Edit Role */}
            <Dialog open={isRoleModalOpen} onOpenChange={setIsRoleModalOpen}>
                <DialogContent className="max-w-[90vw] md:max-w-[400px] rounded-lg p-0 overflow-hidden border-none shadow-2xl">
                    <div className="bg-white dark:bg-slate-900 p-6">
                        <DialogHeader className="mb-4">
                            <DialogTitle className="text-xl font-bold">
                                Set Role: {selectedUser?.name}
                            </DialogTitle>
                            <DialogDescription>
                                Pilih tingkatan akses utama.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={submitRole}>
                            <div className="py-2 mb-6">
                                <RadioGroup
                                    value={
                                        data.role_ids.length > 0
                                            ? String(data.role_ids[0])
                                            : ""
                                    }
                                    onValueChange={(v) =>
                                        setData("role_ids", [parseInt(v)])
                                    }
                                    className="space-y-3"
                                >
                                    {roles.map((role) => (
                                        <div key={role.id}>
                                            <Label
                                                htmlFor={`role-${role.id}`}
                                                className="flex items-center space-x-3 rounded-xl border p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-all [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-primary/5"
                                            >
                                                <RadioGroupItem
                                                    value={String(role.id)}
                                                    id={`role-${role.id}`}
                                                />
                                                <span className="font-semibold text-sm">
                                                    {role.label}
                                                </span>
                                            </Label>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </div>
                            <DialogFooter className="flex-col gap-2">
                                <Button
                                    type="submit"
                                    className="w-full h-11 font-bold"
                                    disabled={processing}
                                >
                                    {processing && (
                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    )}{" "}
                                    Simpan Perubahan
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-full h-11"
                                    onClick={() => setIsRoleModalOpen(false)}
                                >
                                    Batal
                                </Button>
                            </DialogFooter>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
