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
    Search,
    AlertCircle,
    Edit2,
    Trash2,
    Key,
} from "lucide-react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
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
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";

export default function Index({ permissions }) {
    // --- STATES ---
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const [selectedPerm, setSelectedPerm] = React.useState(null);
    const [mode, setMode] = React.useState("create");

    const [sorting, setSorting] = React.useState([]);
    const [columnFilters, setColumnFilters] = React.useState([]);
    const [columnVisibility, setColumnVisibility] = React.useState({});

    // --- FORMS ---
    const form = useForm({
        name: "",
        label: "",
    });

    // --- LOGIC ACTIONS ---
    const closeModal = () => {
        setIsModalOpen(false);
        form.reset();
        form.clearErrors();
        setSelectedPerm(null);
    };

    const openAddModal = () => {
        setMode("create");
        form.reset();
        setIsModalOpen(true);
    };

    const openEditModal = (perm) => {
        setMode("edit");
        setSelectedPerm(perm);
        form.setData({
            name: perm.name,
            label: perm.label,
        });
        setIsModalOpen(true);
    };

    const openDeleteModal = (perm) => {
        setSelectedPerm(perm);
        setIsDeleteModalOpen(true);
    };

    const submitForm = (e) => {
        e.preventDefault();
        if (mode === "create") {
            form.post(route("permissions.store"), {
                onSuccess: () => closeModal(),
            });
        } else {
            form.patch(route("permissions.update", selectedPerm.id), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const submitDelete = () => {
        form.delete(route("permissions.destroy", selectedPerm.id), {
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
            accessorKey: "name",
            header: ({ column }) => (
                <SortableHeader column={column} title="Permission Key" />
            ),
            cell: ({ row }) => (
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                        <Key className="h-4 w-4" />
                    </div>
                    <code className="bg-primary/10 text-primary px-2 py-1 rounded text-[11px] font-bold tracking-tight">
                        {row.original.name}
                    </code>
                </div>
            ),
        },
        {
            accessorKey: "label",
            header: ({ column }) => (
                <SortableHeader column={column} title="Description" />
            ),
            cell: ({ row }) => (
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {row.original.label}
                </span>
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
                <div className="flex justify-end gap-2 pr-4">
                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 border-none transition-all text-amber-600 bg-amber-50 hover:!bg-amber-100 dark:bg-orange-500/10 dark:text-orange-400 dark:hover:!bg-orange-500/20"
                        onClick={() => openEditModal(row.original)}
                    >
                        <Edit2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold ml-1">
                            Edit
                        </span>
                    </Button>

                    <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 px-2 border-none transition-all text-destructive bg-destructive/10 hover:!bg-destructive/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:!bg-red-500/20"
                        onClick={() => openDeleteModal(row.original)}
                    >
                        <Trash2 className="h-4 w-4" />
                        <span className="hidden sm:inline font-semibold ml-1">
                            Hapus
                        </span>
                    </Button>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data: permissions,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        state: { sorting, columnFilters, columnVisibility },
        initialState: { pagination: { pageSize: 10 } },
    });

    return (
        <AuthenticatedLayout header="Permission Management">
            <Head title="Permissions" />

            <div className="w-full max-w-7xl mx-auto space-y-4 pb-10">
                {/* TOOLBAR */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Cari key atau deskripsi..."
                            value={
                                table.getColumn("name")?.getFilterValue() ?? ""
                            }
                            onChange={(e) =>
                                table
                                    .getColumn("name")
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
                            className="gap-2 shadow-sm font-bold px-5"
                        >
                            <PlusCircle className="h-4 w-4" />{" "}
                            <span className="hidden md:inline">
                                Permission Baru
                            </span>
                        </Button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden max-w-[calc(100vw-2rem)] sm:max-w-full">
                    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200">
                        <Table className="w-full sm:table-auto">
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
                                            className="h-24 text-center italic text-muted-foreground"
                                        >
                                            Data tidak ditemukan.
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
                        {permissions.length} data.
                    </div>
                    <div className="flex items-center space-x-2">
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

            {/* MODAL: ADD/EDIT */}
            <Dialog open={isModalOpen} onOpenChange={(v) => !v && closeModal()}>
                <DialogContent className="max-w-[95vw] md:max-w-[500px] rounded-2xl p-0 overflow-hidden border-none shadow-2xl">
                    <div className="bg-white dark:bg-slate-900 p-6">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold">
                                {mode === "edit"
                                    ? "Edit Permission"
                                    : "Permission Baru"}
                            </DialogTitle>
                            <DialogDescription>
                                Gunakan key unik untuk sistem (slug) dan label
                                untuk deskripsi.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={submitForm} className="space-y-5 py-6">
                            <div className="space-y-2">
                                <Label className="font-semibold">
                                    Permission Key (Name)
                                </Label>
                                <Input
                                    placeholder="contoh: file.upload"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData(
                                            "name",
                                            e.target.value
                                                .toLowerCase()
                                                .replace(/\s+/g, "-")
                                        )
                                    }
                                    required
                                />
                                {form.errors.name && (
                                    <p className="text-xs text-destructive">
                                        {form.errors.name}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label className="font-semibold">
                                    Description (Label)
                                </Label>
                                <Input
                                    placeholder="contoh: Izin mengunggah berkas"
                                    value={form.data.label}
                                    onChange={(e) =>
                                        form.setData("label", e.target.value)
                                    }
                                    required
                                />
                                {form.errors.label && (
                                    <p className="text-xs text-destructive">
                                        {form.errors.label}
                                    </p>
                                )}
                            </div>
                            <DialogFooter className="flex-col-reverse sm:flex-row gap-2 pt-4">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-full"
                                    onClick={closeModal}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                    className="w-full font-bold"
                                >
                                    {form.processing ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        "Simpan Data"
                                    )}
                                </Button>
                            </DialogFooter>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>

            {/* MODAL: DELETE */}
            <Dialog
                open={isDeleteModalOpen}
                onOpenChange={setIsDeleteModalOpen}
            >
                <DialogContent className="max-w-[90vw] md:max-w-[400px] rounded-2xl">
                    <DialogHeader>
                        <div className="flex flex-row items-center justify-center gap-2 mb-2 text-destructive">
                            <AlertCircle className="h-6 w-6" />
                            <DialogTitle>Hapus Permission?</DialogTitle>
                        </div>
                        <DialogDescription>
                            Anda akan menghapus{" "}
                            <strong>{selectedPerm?.name}</strong>. Aksi ini
                            tidak dapat dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex-col-reverse sm:flex-row gap-2 pt-6">
                        <Button
                            variant="ghost"
                            onClick={() => setIsDeleteModalOpen(false)}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            className="font-bold"
                            onClick={submitDelete}
                            disabled={form.processing}
                        >
                            {form.processing ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                "Ya, Hapus"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
