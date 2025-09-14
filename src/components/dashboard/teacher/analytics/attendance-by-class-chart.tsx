"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { useTheme } from "next-themes"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { attendanceAnalyticsData } from "@/lib/data"

export function AttendanceByClassChart() {
  const { theme } = useTheme()
  const data = attendanceAnalyticsData.attendanceByClass;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance by Class</CardTitle>
        <CardDescription>Average attendance rate per subject.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={data}>
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis
                    dataKey="subject"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    stroke={theme === "dark" ? "#888" : "#333"}
                    fontSize={12}
                    width={80}
                />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--secondary))' }}
                    contentStyle={{
                        background: theme === 'dark' ? '#2d2d2d' : '#fff',
                        border: '1px solid #555',
                        borderRadius: '0.5rem',
                    }}
                    labelStyle={{ color: theme === 'dark' ? '#fff' : '#333' }}
                    formatter={(value) => [`${value}%`, "Attendance"]}
                />
                <Bar dataKey="attendance" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

