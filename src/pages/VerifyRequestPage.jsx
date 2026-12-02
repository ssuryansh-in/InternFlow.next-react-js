import { Link } from "react-router-dom";
import { MailCheck, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function VerifyRequestPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4 dark:bg-slate-950">
      <Card className="w-full max-w-md border-stone-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
            <MailCheck className="h-7 w-7" />
          </div>
          <CardTitle className="mt-4 font-serif text-2xl font-semibold text-slate-900 dark:text-white">
            Check your email inbox
          </CardTitle>
          <CardDescription className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            A secure, one-time magic sign-in link has been dispatched via Resend.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <p className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              What happens next?
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Open the email from <strong>InternFlow</strong> and click the{" "}
                <strong>Sign In</strong> link.
              </li>
              <li>
                Your token will be verified against the SQLite{" "}
                <code>VerificationToken</code> table.
              </li>
              <li>
                You will be automatically signed in and redirected to your
                dashboard.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              asChild
              variant="outline"
              className="w-full border-stone-300 dark:border-slate-700"
            >
              <Link to="/login" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Return to Sign In
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
