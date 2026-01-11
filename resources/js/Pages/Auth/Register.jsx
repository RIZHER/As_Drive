import { useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";

// Shadcn Components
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

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Create an account
                </h1>
                <p className="text-sm text-muted-foreground">
                    Join As_Drive to manage your production assets
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        placeholder="John Doe"
                        value={data.name}
                        className={
                            errors.name
                                ? "border-destructive focus-visible:ring-destructive"
                                : ""
                        }
                        onChange={(e) => setData("name", e.target.value)}
                        required
                    />
                    {errors.name && (
                        <p className="text-xs font-medium text-destructive w-full max-w-[280px] overflow-hidden">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={data.email}
                        className={
                            errors.email
                                ? "border-destructive focus-visible:ring-destructive"
                                : ""
                        }
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive w-full max-w-[280px] overflow-hidden">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={data.password}
                            className={
                                errors.password
                                    ? "border-destructive focus-visible:ring-destructive w-full max-w-[280px] overflow-hidden"
                                    : ""
                            }
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password_confirmation">Confirm</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            placeholder="••••••••"
                            value={data.password_confirmation}
                            className={
                                errors.password_confirmation
                                    ? "border-destructive focus-visible:ring-destructive w-full max-w-[280px] overflow-hidden"
                                    : ""
                            }
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            required
                        />
                    </div>
                </div>
                {(errors.password || errors.password_confirmation) && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.password || errors.password_confirmation}
                    </p>
                )}

                <Button className="w-full" disabled={processing} type="submit">
                    {processing ? "Creating account..." : "Register"}
                </Button>
                <div className="mt-6 text-center text-sm">
                    Already have an account?{" "}
                    <Link
                        href={route("login")}
                        className="text-primary hover:underline font-medium"
                    >
                        Log in
                    </Link>
                </div>
            </form>
            <div className="mx-auto max-w-[280px] sm:max-w-none mt-8">
                <p className="text-center text-[11px] text-muted-foreground leading-relaxed">
                    By clicking continue, you agree to our{" "}
                    <Link
                        href="#"
                        className="underline underline-offset-4 hover:text-primary transition-colors"
                    >
                        Terms of Service
                    </Link>{" "}
                    and Privacy Policy.
                </p>
            </div>
        </GuestLayout>
    );
}
