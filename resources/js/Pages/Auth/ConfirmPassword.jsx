import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

// Shadcn Components
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { ShieldAlert } from 'lucide-react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'));
    };

    return (
        <GuestLayout>
            <Head title="Confirm Password" />

            <div className="flex flex-col space-y-2 text-center mb-6">
                <div className="mx-auto bg-amber-100 dark:bg-amber-900/30 p-3 rounded-full mb-2">
                    <ShieldAlert className="h-6 w-6 text-amber-600 dark:text-amber-500" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight">
                    Secure Area
                </h1>
                <p className="text-sm text-muted-foreground px-4">
                    Please confirm your password before continuing to this protected area.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        value={data.password}
                        className={errors.password ? "border-destructive focus-visible:ring-destructive" : ""}
                        onChange={(e) => setData('password', e.target.value)}
                        autoFocus
                    />
                    {errors.password && (
                        <p className="text-xs font-medium text-destructive">{errors.password}</p>
                    )}
                </div>

                <div className="flex justify-end pt-2">
                    <Button className="w-full" disabled={processing} type="submit">
                        {processing ? "Confirming..." : "Confirm Access"}
                    </Button>
                </div>
            </form>
        </GuestLayout>
    );
}
