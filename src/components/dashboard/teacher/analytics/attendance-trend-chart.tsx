"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { attendanceAnalyticsData } from "@/lib/data";

export function AttendanceTrendChart() {
  const { theme } = useTheme()
  const data = attendanceAnalyticsData.attendanceTrend;

  return (
    <Card>
        <CardHeader>
            <CardTitle>Attendance Trend</CardTitle>
            <CardDescription>Last 8 days</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
                        <XAxis dataKey="date" stroke={theme === 'dark' ? '#888' : '#333'} fontSize={12} />
                        <YAxis stroke={theme === 'dark' ? '#888' : '#333'} fontSize={12} domain={[80, 100]} tickFormatter={(value) => `${value}%`} />
                        <Tooltip
                            contentStyle={{
                                background: theme === 'dark' ? '#2d2d2d' : '#fff',
                                border: '1px solid #555',
                                borderRadius: '0.5rem',
                            }}
                            labelStyle={{ color: theme === 'dark' ? '#fff' : '#333' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="attendance"
                            stroke="hsl(var(--primary))"
                            strokeWidth={2}
                            dot={{
                                r: 4,
                                fill: "hsl(var(--primary))",
                            }}
                            activeDot={{
                                r: 6,
                                fill: "hsl(var(--primary))",
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
      </CardContent>
    </Card>
  )
}
