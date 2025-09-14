import { notFound } from "next/navigation";
import { teacherClasses } from "@/lib/data";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { QrGenerator } from "@/components/dashboard/teacher/qr-generator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Users } from "lucide-react";

export default function ScheduleSessionPage({ params }: { params: { id: string } }) {
  const cls = teacherClasses.find((c) => c.id === params.id);

  if (!cls) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader userType="teacher" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <QrGenerator classId={cls.id} subject={cls.subject} />
          </div>
          <div className="lg:col-span-3">
             <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">{cls.subject}</CardTitle>
                    <CardDescription>{cls.semester}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <span className="text-foreground">{new Date(cls.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <span className="text-foreground">{cls.time}</span>
                    </div>
                     <div className="flex items-center gap-3 text-sm">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <span className="text-foreground">{cls.attendees}/{cls.totalStudents} students present</span>
                    </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
