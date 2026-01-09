import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

// Shadcn Components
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

    return (
        <GuestLayout>
            <Head title="Reset Password" />

            <div className="flex flex-col space-y-2 text-center mb-6">
                <div className="mx-auto bg-primary/10 p-3 rounded-full mb-2">
                    <KeyRound className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight">
                    Set New Password
                </h1>
                <p className="text-sm text-muted-foreground px-2">
                    Please enter your new password below to regain access.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className={errors.email ? "border-destructive" : ""}
                        onChange={(e) => setData('email', e.target.value)}
                        autoComplete="username"
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">{errors.email}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">New Password</Label>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        value={data.password}
                        className={errors.password ? "border-destructive" : ""}
                        onChange={(e) => setData('password', e.target.value)}
                        autoFocus
                    />
                    {errors.password && (
                        <p className="text-xs font-medium text-destructive">{errors.password}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password_confirmation">Confirm New Password</Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        placeholder="••••••••"
                        value={data.password_confirmation}
                        className={errors.password_confirmation ? "border-destructive" : ""}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                    />
                    {errors.password_confirmation && (
                        <p className="text-xs font-medium text-destructive">{errors.password_confirmation}</p>
                    )}
                </div>

                <Button className="w-full" disabled={processing} type="submit">
                    {processing ? "Updating password..." : "Reset Password"}
                </Button>
            </form>
        </GuestLayout>
    );
}
