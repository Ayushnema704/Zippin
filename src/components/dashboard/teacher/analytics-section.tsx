import { Users, Percent, Target } from "lucide-react";
import { OverviewCard } from "./analytics/overview-card";
import { AttendanceTrendChart } from "./analytics/attendance-trend-chart";
import { AttendanceByClassChart } from "./analytics/attendance-by-class-chart";
import { attendanceAnalyticsData } from "@/lib/data";

export function AnalyticsSection() {
    const { overallAttendance, totalClasses, averageAttendance } = attendanceAnalyticsData;
    return (
        <section>
            <h2 className="text-2xl font-bold mb-4">Attendance Analytics</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <OverviewCard
                    title="Overall Attendance"
                    value={`${overallAttendance}%`}
                    icon={<Percent />}
                    description="Across all classes"
                />
                <OverviewCard
                    title="Average Class Attendance"
                    value={`${averageAttendance}%`}
                    icon={<Target />}
                    description="Per session average"
                />
                <OverviewCard
                    title="Total Classes"
                    value={totalClasses.toString()}
                    icon={<Users />}
                    description="Total sessions held"
                />
                 <OverviewCard
                    title="Top Performing Class"
                    value="History"
                    icon={<Percent />}
                    description="95% average attendance"
                />
            </div>
            <div className="grid gap-4 mt-8 md:grid-cols-2 lg:grid-cols-7">
                <div className="lg:col-span-4">
                    <AttendanceTrendChart />
                </div>
                <div className="lg:col-span-3">
                    <AttendanceByClassChart />
                </div>
            </div>
        </section>
    )
}
