import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

// Shadcn Components
import { Button } from "@/Components/ui/button";
import { MailCheck } from 'lucide-react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    const verificationSent = status === 'verification-link-sent';

    return (
        <GuestLayout>
            <Head title="Email Verification" />

            <div className="flex flex-col space-y-2 text-center mb-6">
                <div className="mx-auto bg-primary/10 p-3 rounded-full mb-2">
                    <MailCheck className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-xl font-semibold tracking-tight">
                    Verify Email
                </h1>
                <p className="text-sm text-muted-foreground px-2">
                    Thanks for joining As_Drive! Please click the link we sent to your email to activate your account.
                </p>
            </div>

            {verificationSent && (
                <div className="mb-4 text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-md border border-emerald-200 dark:border-emerald-800 text-center">
                    A new verification link has been sent to your email.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4 flex flex-col gap-4 items-center justify-between sm:flex-row">
                    <Button disabled={processing} className="w-full sm:w-auto">
                        {processing ? "Sending..." : "Resend Verification Email"}
                    </Button>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-sm text-muted-foreground underline underline-offset-4 hover:text-primary transition-colors"
                    >
                        Log Out
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
