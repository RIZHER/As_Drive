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
                {/* Icon dengan background transparan yang pas untuk tema biru */}
                <div className="mx-auto bg-blue-500/20 lg:bg-primary/10 p-3 rounded-full mb-2">
                    <MailQuestion className="h-6 w-6 text-blue-400 lg:text-primary" />
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-white lg:text-foreground">
                    Reset Password
                </h1>

                <p className="text-sm mx-auto max-w-[280px] md:max-w-[500px] text-blue-100/70 lg:text-muted-foreground">
                    Enter your email and we'll send you a link to get back into your account.
                </p>
            </div>

            {status && (
                <div className="mt-4 mb-2 text-sm font-medium text-emerald-400 lg:text-emerald-600 bg-emerald-500/10 lg:bg-emerald-50 p-3 rounded-md border border-emerald-500/20 lg:border-emerald-200 text-center">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4 mt-6">
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-white lg:text-foreground">
                        Email Address
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="name@company.com"
                        value={data.email}
                        className={`
                            /* Glass effect & White border di mobile */
                            border-white/50 bg-white/10 text-white placeholder:text-white/50
                            /* Default Shadcn di desktop */
                            lg:border-input lg:bg-background lg:text-foreground lg:placeholder:text-muted-foreground
                            ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                        `}
                        onChange={(e) => setData('email', e.target.value)}
                        autoFocus
                    />

                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">{errors.email}</p>
                    )}
                </div>

                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 text-white shadow-lg shadow-blue-900/20"
                    disabled={processing}
                    type="submit"
                >
                    {processing ? "Sending link..." : "Send Reset Link"}
                </Button>
            </form>
        </GuestLayout>
    );
}
