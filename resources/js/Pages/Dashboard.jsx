import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import {
    HardDrive,
    FileVideo,
    Users,
    ArrowUpCircle,
    AlertCircle
} from 'lucide-react';

// Shadcn Components
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Progress } from "@/Components/ui/progress";
import { Badge } from "@/Components/ui/badge";

export default function Dashboard() {
    return (
        <AuthenticatedLayout header="Overview">
            <Head title="Dashboard" />

            {/* Gunakan overflow-hidden pada kontainer utama untuk mencegah scroll-x */}
            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-full overflow-hidden">
                <div className="space-y-6">

                    {/* Stats Grid - Gunakan grid-cols-1 sebagai default mobile */}
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Storage</CardTitle>
                                <HardDrive className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">1.2 TB</div>
                                <Progress value={65} className="mt-2 h-2" />
                                <p className="text-xs text-muted-foreground mt-2">
                                    65% of 2 TB HDD used
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
                                <AlertCircle className="h-4 w-4 text-destructive" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">12</div>
                                <p className="text-xs text-muted-foreground mt-1 text-nowrap">
                                    Files locked for clients
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">48</div>
                                <p className="text-xs text-muted-foreground mt-1 text-nowrap">
                                    Across all productions
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Uploads Today</CardTitle>
                                <ArrowUpCircle className="h-4 w-4 text-blue-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">+24</div>
                                <p className="text-xs text-muted-foreground mt-1 text-nowrap">
                                    Files uploaded by team
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Recent Activity Section */}
                    <Card className="max-w-full overflow-hidden">
                        <CardHeader>
                            <CardTitle>Recent Files</CardTitle>
                            <CardDescription>Latest uploads for clients and internal team.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { name: "Wedding_Teaser_Final.mp4", client: "Budi & Susi", size: "1.2 GB", status: "Paid" },
                                    { name: "Company_Profile_Draft_V2.mp4", client: "PT. Maju Jaya", size: "850 MB", status: "Unpaid" },
                                    { name: "Raw_Footage_Day_1.zip", client: "Internal", size: "15.4 GB", status: "Internal" },
                                ].map((file, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded shrink-0">
                                                <FileVideo className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div className="truncate">
                                                <div className="text-sm font-medium truncate">{file.name}</div>
                                                <div className="text-xs text-muted-foreground">{file.client} • {file.size}</div>
                                            </div>
                                        </div>
                                        <Badge className="shrink-0" variant={file.status === 'Paid' ? 'default' : file.status === 'Unpaid' ? 'destructive' : 'secondary'}>
                                            {file.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
