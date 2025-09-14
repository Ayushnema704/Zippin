import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { teacherClasses } from "@/lib/data";
import { UpcomingClasses } from "@/components/dashboard/shared/upcoming-classes";
import { Button } from "@/components/ui/button";
import { AnalyticsSection } from "@/components/dashboard/teacher/analytics-section";

export default function TeacherDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader userType="teacher" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
          <Button asChild size="lg">
            <Link href="/teacher/schedule/new">
              <PlusCircle className="mr-2 h-5 w-5" />
              New Class Session
            </Link>
          </Button>
        </div>
        <AnalyticsSection />
        <div>
          <h2 className="text-2xl font-bold mb-4">Upcoming Classes</h2>
          <UpcomingClasses classes={teacherClasses} userType="teacher" />
        </div>
      </main>
    </div>
  );
}
