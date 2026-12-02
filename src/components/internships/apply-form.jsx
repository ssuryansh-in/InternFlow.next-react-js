import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "@/lib/validations";
import { applyToInternship } from "@/actions/application.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ApplyForm({
  internshipId,
  alreadyApplied,
  existingStatus,
  onApplied,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [hasApplied, setHasApplied] = useState(alreadyApplied);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      internshipId,
      coverNote: "",
      resumeUrl: "",
    },
  });

  async function onSubmit(values) {
    setSubmitting(true);
    const result = await applyToInternship(values);
    setSubmitting(false);

    if (result.success) {
      setHasApplied(true);
      toast.success(result.message);
      if (onApplied) onApplied(result.data);
    } else {
      toast.error(result.message || result.error);
    }
  }

  if (hasApplied) {
    return (
      <div className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-5 text-sm text-emerald-900 dark:text-emerald-200">
        <div className="flex items-center gap-2 font-semibold">
          <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          Application Submitted
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-emerald-800/90 dark:text-emerald-300/90">
          You have already applied to this internship. Current status:{" "}
          <strong>{existingStatus || "PENDING"}</strong>. Duplicate applications
          are disabled.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="hidden" {...register("internshipId")} />

      <div className="space-y-1.5">
        <Label htmlFor="resumeUrl">GitHub Link </Label>
        <Input
          id="resumeUrl"
          placeholder="https://github.com/username"
          {...register("resumeUrl")}
          className="bg-[#FAF8F5] dark:bg-slate-950"
        />
        {errors.resumeUrl && (
          <p className="text-xs text-rose-600">{errors.resumeUrl.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="coverNote">Statement of Interest *</Label>
        <Textarea
          id="coverNote"
          rows={4}
          placeholder="Describe your coursework and technical skills"
          {...register("coverNote")}
          className="bg-[#FAF8F5] dark:bg-slate-950"
        />
        {errors.coverNote && (
          <p className="text-xs text-rose-600">{errors.coverNote.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full gap-2 bg-[#0F172A] text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Application
          </>
        )}
      </Button>
    </form>
  );
}
