import Link from "next/link";
import { Calendar, ChevronRight, Clock, Users, QrCode } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import type { Class } from "@/lib/data";
import { Button } from "@/components/ui/button";

type UpcomingClassesProps = {
  classes: Class[];
  userType: "teacher" | "student";
};

export function UpcomingClasses({ classes, userType }: UpcomingClassesProps) {
  return (
    <div className="space-y-4">
      {classes.map((cls) => (
        <Card key={cls.id} className="hover:shadow-md transition-shadow flex flex-col">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div>
                <CardTitle className="text-xl">{cls.subject}</CardTitle>
                <p className="text-sm text-muted-foreground">{cls.semester}</p>
              </div>
              {userType === 'teacher' && (
                <Link href={`/teacher/schedule/${cls.id}`} className="ml-auto">
                    <Button variant="ghost" size="icon">
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </Button>
                </Link>
              )}
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(cls.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{cls.time}</span>
                </div>
                {userType === 'teacher' && (
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{cls.attendees}/{cls.totalStudents} students</span>
                  </div>
                )}
              </div>
            </CardContent>
            {userType === 'student' && (
                <CardFooter>
                    <Button asChild className="w-full sm:w-auto ml-auto bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/student/scan">
                            <QrCode className="mr-2 h-4 w-4" />
                            Scan Attendance QR
                        </Link>
                    </Button>
                </CardFooter>
            )}
        </Card>
      ))}
    </div>
  );
}
