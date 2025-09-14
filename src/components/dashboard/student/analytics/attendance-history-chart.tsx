"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { studentAnalyticsData } from "@/lib/data";

export function AttendanceHistoryChart() {
  const { theme } = useTheme()
  const data = studentAnalyticsData.attendanceHistory;

  return (
    <Card>
        <CardHeader>
            <CardTitle>Your Attendance History</CardTitle>
            <CardDescription>Weekly attendance over the last 8 weeks</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
                        <XAxis dataKey="week" stroke={theme === 'dark' ? '#888' : '#333'} fontSize={12} />
                        <YAxis stroke={theme === 'dark' ? '#888' : '#333'} fontSize={12} domain={[60, 100]} tickFormatter={(value) => `${value}%`} />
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
                            stroke="hsl(var(--accent))"
                            strokeWidth={2}
                            dot={{
                                r: 4,
                                fill: "hsl(var(--accent))",
                            }}
                            activeDot={{
                                r: 6,
                                fill: "hsl(var(--accent))",
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
      </CardContent>
    </Card>
  )
}