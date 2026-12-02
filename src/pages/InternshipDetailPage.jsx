import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ApplyForm } from "@/components/internships/apply-form";

export default function InternshipDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { ok, status, data } = await apiRequest(`/api/internships/${id}`);
      if (!active) return;
      if (status === 404 || !ok || !data?.internship) {
        setNotFound(true);
      } else {
        setInternship(data.internship);
      }
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading internship details...</div>;
  }

  if (notFound || !internship) {
    return (
      <div className="space-y-4 p-8 text-center">
        <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
          Internship not found
        </h2>
        <Button asChild variant="outline">
          <Link to="/internships">Back to Explorer</Link>
        </Button>
      </div>
    );
  }

  const existingApplication = internship.applications?.[0];

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-1.5">
        <Link to="/internships">
          <ArrowLeft className="h-4 w-4" />
          Back to Explorer
        </Link>
      </Button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
            <CardHeader className="space-y-3 border-b border-stone-100 pb-6 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{internship.department}</Badge>
                <Badge variant="outline">{internship.mode}</Badge>
                <Badge className="bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Award className="mr-1 h-3.5 w-3.5" />
                  Up to {internship.maxCredits} Credits
                </Badge>
              </div>

              <CardTitle className="font-serif text-2xl sm:text-3xl text-slate-900 dark:text-white">
                {internship.title}
              </CardTitle>

              <p className="flex items-center gap-2 text-base font-medium text-slate-700 dark:text-slate-300">
                <Building2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                {internship.company}
              </p>
            </CardHeader>

            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#FAF8F5] p-4 text-sm sm:grid-cols-4 dark:bg-slate-950">
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="mt-1 flex items-center gap-1 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                    {internship.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Duration</p>
                  <p className="mt-1 flex items-center gap-1 font-medium">
                    <Clock className="h-3.5 w-3.5 text-emerald-700" />
                    {internship.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Stipend</p>
                  <p className="mt-1 font-semibold text-emerald-800 dark:text-emerald-400">
                    {internship.stipend}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Deadline</p>
                  <p className="mt-1 flex items-center gap-1 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                    {formatDate(internship.deadline)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Role Description
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {internship.description}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Technical Requirements
                </h3>
                <div className="mt-2 rounded-xl border border-stone-200/80 bg-[#FAF8F5] p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {internship.requirements}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card className="sticky top-24 border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="font-serif text-xl">
                Submit Application
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Applying as <strong>{user?.name || user?.email}</strong>
              </p>
            </CardHeader>
            <CardContent>
              <ApplyForm
                internshipId={internship.id}
                alreadyApplied={Boolean(existingApplication)}
                existingStatus={existingApplication?.status}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
