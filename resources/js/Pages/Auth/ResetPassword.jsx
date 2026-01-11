import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { KeyRound } from 'lucide-react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'));
    };

    // Style helper untuk input glassmorphism
    const inputStyle = `
        border-white/50 bg-white/10 text-white placeholder:text-white/50
        lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
    `;

    return (
        <GuestLayout>
            <Head title="Reset Password" />

            <div className="flex flex-col space-y-2 text-center mb-6">
                <div className="mx-auto bg-blue-500/20 lg:bg-primary/10 p-3 rounded-full mb-2">
                    <KeyRound className="h-6 w-6 text-blue-400 lg:text-primary" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight text-white lg:text-foreground">
                    Set New Password
                </h1>
                <p className="text-sm text-blue-100/70 lg:text-muted-foreground px-2">
                    Please enter your new password below to regain access.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-white lg:text-foreground">Email Address</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className={`${inputStyle} ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => setData('email', e.target.value)}
                        autoComplete="username"
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">{errors.email}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className="text-white lg:text-foreground">New Password</Label>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        value={data.password}
                        className={`${inputStyle} ${errors.password ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => setData('password', e.target.value)}
                        autoFocus
                    />
                    {errors.password && (
                        <p className="text-xs font-medium text-destructive">{errors.password}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password_confirmation" className="text-white lg:text-foreground">Confirm New Password</Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        placeholder="••••••••"
                        value={data.password_confirmation}
                        className={`${inputStyle} ${errors.password_confirmation ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                    />
                    {errors.password_confirmation && (
                        <p className="text-xs font-medium text-destructive">{errors.password_confirmation}</p>
                    )}
                </div>

                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 text-white shadow-lg shadow-blue-900/20"
                    disabled={processing}
                    type="submit"
                >
                    {processing ? "Updating password..." : "Reset Password"}
                </Button>
            </form>
        </GuestLayout>
    );
}
