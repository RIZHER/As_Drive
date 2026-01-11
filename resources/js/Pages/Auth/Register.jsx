import { useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("register"));
    };

    // Style helper untuk input agar tidak mengulang kode yang sama
    const inputStyle = `
        border-white/50 bg-white/10 text-white placeholder:text-white/50
        lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
    `;

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight text-white lg:text-foreground">
                    Create an account
                </h1>
                <p className="text-sm text-blue-100/70 lg:text-muted-foreground">
                    Join As_Drive to manage your production assets
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-white lg:text-foreground">Full Name</Label>
                    <Input
                        id="name"
                        placeholder="John Doe"
                        value={data.name}
                        className={`${inputStyle} ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                    />
                    {errors.name && (
                        <p className="text-xs font-medium text-destructive">{errors.name}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-white lg:text-foreground">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={data.email}
                        className={`${inputStyle} ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">{errors.email}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-white lg:text-foreground">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={data.password}
                            className={`${inputStyle} ${errors.password ? "border-destructive focus-visible:ring-destructive" : ""}`}
                            onChange={(e) => setData("password", e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password_confirmation" className="text-white lg:text-foreground">Confirm</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            placeholder="••••••••"
                            value={data.password_confirmation}
                            className={`${inputStyle} ${errors.password_confirmation ? "border-destructive focus-visible:ring-destructive" : ""}`}
                            onChange={(e) => setData("password_confirmation", e.target.value)}
                            required
                        />
                    </div>
                </div>

                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 text-white mt-2"
                    disabled={processing}
                    type="submit"
                >
                    {processing ? "Creating account..." : "Register"}
                </Button>

                <div className="mt-6 text-center text-sm text-blue-100/70 lg:text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href={route("login")}
                        className="text-blue-300 lg:text-primary hover:underline font-medium"
                    >
                        Log in
                    </Link>
                </div>
            </form>

            <div className="mx-auto max-w-[280px] sm:max-w-none mt-8">
                <p className="text-center text-[11px] text-blue-100/50 lg:text-muted-foreground leading-relaxed">
                    By clicking continue, you agree to our{" "}
                    <Link
                        href="#"
                        className="underline underline-offset-4 text-blue-300 lg:text-foreground hover:text-white lg:hover:text-primary transition-colors"
                    >
                        Terms of Service
                    </Link>{" "}
                    and Privacy Policy.
                </p>
            </div>
        </GuestLayout>
    );
}
