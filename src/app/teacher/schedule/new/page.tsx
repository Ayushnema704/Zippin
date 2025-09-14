import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ScheduleForm } from "@/components/dashboard/teacher/schedule-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewSchedulePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader userType="teacher" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-4xl gap-2">
            <h1 className="text-3xl font-bold">Create New Class Session</h1>
            <p className="text-muted-foreground">Fill in the details below or upload a schedule file to get started.</p>
        </div>
        <div className="mx-auto w-full max-w-4xl mt-4">
            <Card>
                <CardContent className="pt-6">
                    <ScheduleForm />
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
