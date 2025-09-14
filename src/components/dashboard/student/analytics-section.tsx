import { Users, Percent, TrendingUp } from "lucide-react";
import { OverviewCard } from "../teacher/analytics/overview-card";
import { studentAnalyticsData } from "@/lib/data";
import { AttendanceHistoryChart } from "./analytics/attendance-history-chart";
import { AttendanceBySubjectChart } from "./analytics/attendance-by-subject-chart";

export function StudentAnalyticsSection() {
    const { overallAttendance, classesAttended, totalClasses, attendanceStreak } = studentAnalyticsData;
    return (
        <section>
            <h2 className="text-2xl font-bold mb-4">Your Analytics</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <OverviewCard
                    title="Overall Attendance"
                    value={`${overallAttendance}%`}
                    icon={<Percent />}
                    description="Your average across all classes"
                />
                <OverviewCard
                    title="Classes Attended"
                    value={`${classesAttended} / ${totalClasses}`}
                    icon={<Users />}
                    description="Total classes you've checked into"
                />
                <OverviewCard
                    title="Attendance Streak"
                    value={`${attendanceStreak} days`}
                    icon={<TrendingUp />}
                    description="Consecutive days with perfect attendance"
                />
            </div>
            <div className="grid gap-4 mt-8 md:grid-cols-2 lg:grid-cols-7">
                <div className="lg:col-span-4">
                    <AttendanceHistoryChart />
                </div>
                <div className="lg:col-span-3">
                    <AttendanceBySubjectChart />
                </div>
            </div>
        </section>
    )
}
