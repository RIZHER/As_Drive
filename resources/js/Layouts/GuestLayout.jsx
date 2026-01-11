import { Link } from "@inertiajs/react";
import { HardDrive } from "lucide-react";
import { useState, useEffect } from "react";

const images = [
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555169062-013468b47731?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1767795197651-cdedb2782599?q=80&w=1145&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=1012&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1552168324-d612d77725e3?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

export default function GuestLayout({ children }) {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center lg:grid lg:max-w-none lg:grid-cols-2 lg:px-0">

            {/* Background Slider (Muncul di Mobile & Desktop) */}
            <div className="absolute inset-0 w-full h-full lg:relative lg:flex lg:h-full lg:flex-col bg-muted">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                            index === currentImage ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ backgroundImage: `url(${img})` }}
                    />
                ))}

                {/* Gradasi Biru Malam (Z-Index 10) */}
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-blue-950/90 via-[#020617]/70 to-black/90 lg:to-black" />

                {/* Content Sisi Kiri (Hanya muncul di Desktop) */}
                <div className="relative z-20 hidden h-full flex-col p-10 text-white lg:flex">
                    <div className="flex items-center gap-2 text-lg font-medium">
                        <HardDrive className="h-6 w-6" />
                        As_Drive Production
                    </div>
                    <div className="mt-auto">
                        <blockquote className="space-y-2">
                            <p className="text-lg">
                                "As_Drive has completely transformed how we deliver high-quality video assets to our global clients."
                            </p>
                            <footer className="text-sm">Rizher — Lead Editor</footer>
                        </blockquote>
                    </div>
                </div>
            </div>

            {/* Sisi Kanan (Form Auth) */}
            <div className="relative z-30 w-full px-4 lg:p-8">
                {/* Glass Effect Card di Mobile */}
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]
                                bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl
                                lg:bg-transparent lg:backdrop-blur-none lg:border-none lg:p-0 lg:shadow-none text-white md:text-black">

                    {/* Logo Mobile (Hanya muncul di Mobile) */}
                    <div className="flex flex-col items-center gap-2 lg:hidden">
                        <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-500/30">
                            <HardDrive className="h-5 w-5 text-white" />
                        </div>
                        <h1 className="text-white font-bold text-m tracking-tight">As_Drive</h1>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
