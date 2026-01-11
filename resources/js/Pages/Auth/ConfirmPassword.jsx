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
                {/* Icon dengan penyesuaian warna agar kontras di mobile */}
                <div className="mx-auto bg-amber-100 lg:dark:bg-amber-900/30 p-3 rounded-full mb-2 bg-opacity-20">
                    <ShieldAlert className="h-6 w-6 text-amber-400 lg:text-amber-600" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight text-white lg:text-foreground">
                    Secure Area
                </h1>
                <p className="text-sm text-blue-100/70 lg:text-muted-foreground px-4">
                    Please confirm your password before continuing to this protected area.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    {/* Label Putih di Mobile */}
                    <Label htmlFor="password" className="text-white lg:text-foreground">
                        Password
                    </Label>

                    <Input
                        id="password"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        value={data.password}
                        className={`
                            /* Border putih di mobile, border default Shadcn di desktop */
                            border-white/50 bg-white/10 text-white placeholder:text-white/50
                            lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
                            ${errors.password ? "border-destructive focus-visible:ring-destructive" : ""}
                        `}
                        onChange={(e) => setData('password', e.target.value)}
                        autoFocus
                    />

                    {errors.password && (
                        <p className="text-xs font-medium text-destructive">{errors.password}</p>
                    )}
                </div>

                <div className="flex justify-end pt-2">
                    {/* Button Full Width yang konsisten */}
                    <Button
                        className="w-full bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 text-white"
                        disabled={processing}
                        type="submit"
                    >
                        {processing ? "Confirming..." : "Confirm Access"}
                    </Button>
                </div>
            </form>
        </GuestLayout>
    );
}
