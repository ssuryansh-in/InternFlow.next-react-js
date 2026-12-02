import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { workLogSchema } from "@/lib/validations";
import { createWorkLog } from "@/actions/worklog.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, PlusCircle } from "lucide-react";

export function WorkLogForm({ internships, onCreated }) {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(workLogSchema),
    defaultValues: {
      internshipId: internships[0]?.id || "",
      date: "2026-03-15",
      hours: 8,
      title: "",
      description: "",
    },
  });

  async function onSubmit(values) {
    setSubmitting(true);
    const result = await createWorkLog(values);
    setSubmitting(false);

    if (result.success) {
      toast.success(result.message);
      reset({
        internshipId: values.internshipId,
        date: values.date,
        hours: 8,
        title: "",
        description: "",
      });
      if (onCreated && result.log) {
        onCreated(result.log);
      }
    } else {
      toast.error(result.message);
    }
  }

  if (internships.length === 0) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-300">
        No open internships available to log hours against.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="internshipId">Internship *</Label>
        <select
          id="internshipId"
          {...register("internshipId")}
          className="h-10 w-full rounded-md border border-stone-300 bg-[#FAF8F5] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        >
          {internships.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title} — {item.company}
            </option>
          ))}
        </select>
        {errors.internshipId && (
          <p className="text-xs text-rose-600">{errors.internshipId.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            type="date"
            {...register("date")}
            className="bg-[#FAF8F5] dark:bg-slate-950"
          />
          {errors.date && (
            <p className="text-xs text-rose-600">{errors.date.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="hours">Hours Worked *</Label>
          <Input
            id="hours"
            type="number"
            step="0.5"
            {...register("hours", { valueAsNumber: true })}
            className="bg-[#FAF8F5] dark:bg-slate-950"
          />
          {errors.hours && (
            <p className="text-xs text-rose-600">{errors.hours.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="title">Task Summary *</Label>
        <Input
          id="title"
          placeholder="e.g., Built Prisma Schema & Seed Script"
          {...register("title")}
          className="bg-[#FAF8F5] dark:bg-slate-950"
        />
        {errors.title && (
          <p className="text-xs text-rose-600">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Work Description *</Label>
        <Textarea
          id="description"
          rows={4}
          placeholder="Describe what you built, tested, or documented..."
          {...register("description")}
          className="bg-[#FAF8F5] dark:bg-slate-950"
        />
        {errors.description && (
          <p className="text-xs text-rose-600">{errors.description.message}</p>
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
            <PlusCircle className="h-4 w-4" />
            Submit Work Hours
          </>
        )}
      </Button>
    </form>
  );
}
