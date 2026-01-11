import { Link, Head } from '@inertiajs/react';
import { HardDrive, ShieldCheck, Zap, Share2, ArrowRight } from 'lucide-react';
import { Button } from "@/Components/ui/button";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome to As_Drive" />
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 selection:bg-primary selection:text-primary-foreground">

                {/* Simple Navbar */}
                <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
                    <div className="flex items-center gap-2 font-bold text-2xl text-primary">
                        <HardDrive className="h-8 w-8" />
                        <span>As_Drive</span>
                    </div>
                    <div className="flex gap-4">
                        {auth.user ? (
                            <Button asChild variant="default">
                                <Link href={route('dashboard')}>Go to Dashboard</Link>
                            </Button>
                        ) : (
                            <>
                                <Button asChild variant="secondary" className="border border-primary">
                                    <Link href={route('login')}>Log in</Link>
                                </Button>
                                <Button asChild variant="default">
                                    <Link href={route('register')}>Get Started</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Section */}
                <main className="max-w-7xl mx-auto px-6 pt-20 pb-32">
                    <div className="text-center space-y-8">
                        <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium bg-white dark:bg-slate-900 shadow-sm">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                            Now managing 20TB+ Production Assets
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                            The Private Cloud for <br />
                            <span className="text-primary">Production Houses</span>
                        </h1>

                        <p className="max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
                            Securely store, manage, and share high-resolution video assets with your clients.
                            Built-in payment protection for your creative works.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button size="lg" className="h-12 px-8 text-lg" asChild>
                                <Link href={auth.user ? route('dashboard') : route('register')}>
                                    Start Managing Now <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                                View Demo
                            </Button>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-3 gap-8 mt-32">
                        <FeatureCard
                            icon={<ShieldCheck className="h-10 w-10 text-primary" />}
                            title="Payment Lock"
                            description="Automatically restrict file downloads until the client settles the payment."
                        />
                        <FeatureCard
                            icon={<Zap className="h-10 w-10 text-primary" />}
                            title="High Speed"
                            description="Optimized for large video file transfers directly to your external HDD."
                        />
                        <FeatureCard
                            icon={<Share2 className="h-10 w-10 text-primary" />}
                            title="Client Portal"
                            description="Professional white-label links for your clients to review their videos."
                        />
                    </div>
                </main>

                <footer className="py-10 border-t text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} As_Drive Production House. Built for creators.
                </footer>
            </div>
        </>
    );
}

function FeatureCard({ icon, title, description }) {
    return (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </div>
    );
}
