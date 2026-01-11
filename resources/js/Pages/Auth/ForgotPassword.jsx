import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

// Shadcn Components
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { MailQuestion } from 'lucide-react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            <div className="flex flex-col space-y-2 text-center">
                <div className="mx-auto bg-primary/10 p-3 rounded-full mb-2">
                    <MailQuestion className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Reset Password
                </h1>
                <p className="text-sm mx-auto max-w-[280px] md:max-w-[500px]">
                    Enter your email and we'll send you a link to get back into your account.
                </p>
            </div>

            {status && (
                <div className="mb-4 text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-md border border-emerald-200 dark:border-emerald-800">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="name@company.com"
                        value={data.email}
                        className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                        onChange={(e) => setData('email', e.target.value)}
                        autoFocus
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">{errors.email}</p>
                    )}
                </div>

                <Button className="w-full" disabled={processing} type="submit">
                    {processing ? "Sending link..." : "Send Reset Link"}
                </Button>
            </form>
        </GuestLayout>
    );
}
