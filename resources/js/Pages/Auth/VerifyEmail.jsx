import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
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
                {/* Icon dengan warna yang menyala di background gelap */}
                <div className="mx-auto bg-blue-500/20 lg:bg-primary/10 p-3 rounded-full mb-2">
                    <MailCheck className="h-6 w-6 text-blue-400 lg:text-primary" />
                </div>

                <h1 className="text-xl font-semibold tracking-tight text-white lg:text-foreground">
                    Verify Email
                </h1>

                <p className="text-sm text-blue-100/70 lg:text-muted-foreground px-2">
                    Thanks for joining As_Drive! Please click the link we sent to your email to activate your account.
                </p>
            </div>

            {verificationSent && (
                <div className="mb-6 text-sm font-medium text-emerald-400 lg:text-emerald-600 bg-emerald-500/10 lg:bg-emerald-50 p-3 rounded-md border border-emerald-500/20 lg:border-emerald-200 text-center">
                    A new verification link has been sent to your email.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4 flex flex-col gap-6 items-center justify-between sm:flex-row">
                    <Button
                        disabled={processing}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 lg:bg-primary lg:hover:bg-primary/90 text-white shadow-lg shadow-blue-900/20"
                    >
                        {processing ? "Sending..." : "Resend Verification Email"}
                    </Button>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-sm text-blue-300 lg:text-muted-foreground underline underline-offset-4 hover:text-white lg:hover:text-primary transition-colors"
                    >
                        Log Out
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
