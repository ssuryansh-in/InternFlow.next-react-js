import { z } from "zod";

export const internshipSchema = z.object({
  title: z.string().min(4, "Title must be at least 4 characters"),
  company: z.string().min(2, "Company name is required"),
  department: z.string().min(2, "Department or category is required"),
  location: z.string().min(2, "Location is required"),
  mode: z.enum(["REMOTE", "HYBRID", "ONSITE"]),
  description: z.string().min(20, "Description must be at least 20 characters"),
  requirements: z.string().min(10, "Please list the required technical skills"),
  stipend: z.string().min(2, "Stipend details are required"),
  duration: z.string().min(2, "Duration is required (e.g., 12 Weeks)"),
  maxCredits: z.number().int().min(1, "Minimum 1 credit").max(12, "Maximum 12 credits"),
  deadline: z.string().min(1, "Deadline date is required"),
});

export const applicationSchema = z.object({
  internshipId: z.string().min(1, "Internship ID is required"),
  coverNote: z
    .string()
    .min(20, "Please write at least 20 characters explaining why you are a good fit")
    .max(1000, "Cover note must be under 1000 characters"),
  resumeUrl: z
    .string()
    .url("Please enter a valid URL (e.g., https://github.com/username)")
    .optional()
    .or(z.literal("")),
});

export const workLogSchema = z.object({
  internshipId: z.string().min(1, "Please select an internship"),
  date: z.string().min(1, "Work date is required"),
  hours: z
    .number()
    .min(0.5, "Minimum log is 0.5 hours")
    .max(60, "Maximum log per entry is 60 hours"),
  title: z
    .string()
    .min(4, "Task title must be at least 4 characters")
    .max(120, "Task title must be under 120 characters"),
  description: z
    .string()
    .min(15, "Please describe the work completed (at least 15 characters)")
    .max(1000, "Description must be under 1000 characters"),
});

export const reviewWorkLogSchema = z.object({
  workLogId: z.string().min(1, "WorkLog ID is required"),
  status: z.enum(["VERIFIED", "REJECTED"]),
  supervisorComment: z
    .string()
    .min(3, "Please provide brief feedback for the student")
    .max(500, "Comment must be under 500 characters"),
});

export const evaluationSchema = z.object({
  studentId: z.string().min(1, "Student is required"),
  internshipId: z.string().min(1, "Internship is required"),
  rating: z.number().int().min(1).max(5),
  technicalSkills: z.number().int().min(1).max(5),
  punctuality: z.number().int().min(1).max(5),
  communication: z.number().int().min(1).max(5),
  overallFeedback: z
    .string()
    .min(15, "Evaluation feedback must be at least 15 characters"),
  recommendation: z.enum([
    "HIGHLY_RECOMMENDED",
    "RECOMMENDED",
    "NEEDS_IMPROVEMENT",
  ]),
});
