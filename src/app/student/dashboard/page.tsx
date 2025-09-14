import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { studentClasses } from "@/lib/data";
import { UpcomingClasses } from "@/components/dashboard/shared/upcoming-classes";
import { StudentAnalyticsSection } from "@/components/dashboard/student/analytics-section";
import { Separator } from "@/components/ui/separator";

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader userType="student" />
      <main className="flex flex-1 flex-col gap-8 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
        </div>
        
        <StudentAnalyticsSection />
        
        <Separator />
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Your Upcoming Classes</h2>
          <UpcomingClasses classes={studentClasses} userType="student" />
        </div>
      </main>
    </div>
  );
}
