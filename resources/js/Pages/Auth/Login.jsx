import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Checkbox } from "@/Components/ui/checkbox";

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight text-white lg:text-foreground">
                    Log in to Account
                </h1>
                <p className="text-sm text-blue-100/70 lg:text-muted-foreground">
                    Login As_Drive to manage your production assets
                </p>
            </div>

            {status && (
                <div className="mb-4 mx-auto w-full max-w-[280px] overflow-hidden bg-emerald-500/10 p-2 rounded-md border border-emerald-500/20">
                    <p className="font-medium text-sm text-emerald-400 lg:text-emerald-600 text-center italic leading-relaxed break-words">
                        {status}
                    </p>
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label
                        htmlFor="email"
                        className="lg:text-foreground text-white"
                    >
                        Email
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={data.email}
                        className={`
                            border-white/50 bg-white/10 text-white placeholder:text-white/50
                            lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
                            ${
                                errors.email
                                    ? "border-destructive focus-visible:ring-destructive"
                                    : ""
                            }
                        `}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive w-full max-w-[280px] overflow-hidden">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label
                            htmlFor="password"
                            className="lg:text-foreground text-white"
                        >
                            Password
                        </Label>
                        <Link
                            href={route("password.request")}
                            className="text-xs text-blue-300 lg:text-primary hover:underline font-medium"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={data.password}
                        className={`
                            border-white/50 bg-white/10 text-white placeholder:text-white/50
                            lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
                            ${
                                errors.password
                                    ? "border-destructive focus-visible:ring-destructive"
                                    : ""
                            }
                        `}
                        onChange={(e) => setData("password", e.target.value)}
                        required
                    />
                    {errors.password && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.password}
                        </p>
                    )}
                </div>

                <div className="flex items-center space-x-2 pt-1">
                    {/* Checkbox border putih di mobile agar terlihat */}
                    <Checkbox
                        id="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) =>
                            setData("remember", checked)
                        }
                        className="border-white/50 lg:border-primary data-[state=checked]:bg-blue-600 lg:data-[state=checked]:bg-primary"
                    />
                    <label
                        htmlFor="remember"
                        className="text-sm font-medium leading-none cursor-pointer text-blue-100/70 lg:text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Remember me on this device
                    </label>
                </div>

                <Button
                    className="w-full h-11 shadow-lg bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 shadow-blue-900/20 lg:shadow-none"
                    disabled={processing}
                    type="submit"
                >
                    {processing ? "Processing..." : "Log in"}
                </Button>

                <div className="mt-6 text-center text-sm text-blue-100/70 lg:text-muted-foreground">
                    Don't have an account?{" "}
                    <Link
                        href={route("register")}
                        className="text-blue-300 lg:text-primary hover:underline font-bold"
                    >
                        Sign up now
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
