import { Link } from '@inertiajs/react';
import { HardDrive } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            {/* Sisi Kiri: Gambar/Quote (Hanya muncul di Desktop) */}
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-slate-900" /> {/* Ganti dengan img jika ada background */}
                <div className="relative z-20 flex items-center gap-2 text-lg font-medium">
                    <HardDrive className="h-6 w-6" />
                    As_Drive Production
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            "As_Drive has completely transformed how we deliver high-quality video assets to our global clients."
                        </p>
                        <footer className="text-sm">Rizher — Lead Editor</footer>
                    </blockquote>
                </div>
            </div>

            {/* Sisi Kanan: Form Auth */}
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-10 sm:w-[350px]">
                    {children}
                </div>
            </div>
        </div>
    );
}
