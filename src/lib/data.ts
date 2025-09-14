export type Class = {
  id: string;
  subject: string;
  semester: string;
  date: string;
  time: string;
  attendees: number;
  totalStudents: number;
};

export const teacherClasses: Class[] = [
  {
    id: 'math101-fall24',
    subject: 'Calculus 101',
    semester: 'Fall 2024',
    date: '2024-10-28',
    time: '10:00 AM',
    attendees: 32,
    totalStudents: 35,
  },
  {
    id: 'phy201-fall24',
    subject: 'Physics for Engineers',
    semester: 'Fall 2024',
    date: '2024-10-28',
    time: '01:00 PM',
    attendees: 38,
    totalStudents: 42,
  },
  {
    id: 'cs301-fall24',
    subject: 'Data Structures',
    semester: 'Fall 2024',
    date: '2024-10-29',
    time: '09:00 AM',
    attendees: 25,
    totalStudents: 28,
  },
];

export const studentClasses: Class[] = [
  {
    id: 'math101-fall24',
    subject: 'Calculus 101',
    semester: 'Fall 2024',
    date: '2024-10-28',
    time: '10:00 AM',
    attendees: 1,
    totalStudents: 35,
  },
  {
    id: 'eng202-fall24',
    subject: 'Shakespearean Literature',
    semester: 'Fall 2024',
    date: '2024-10-28',
    time: '11:00 AM',
    attendees: 1,
    totalStudents: 25,
  },
];

export const attendanceAnalyticsData = {
  overallAttendance: 92,
  averageAttendance: 88,
  totalClasses: 24,
  attendanceTrend: [
    { date: 'Oct 21', attendance: 85 },
    { date: 'Oct 22', attendance: 88 },
    { date: 'Oct 23', attendance: 90 },
    { date: 'Oct 24', attendance: 92 },
    { date: 'Oct 25', attendance: 89 },
    { date: 'Oct 26', attendance: 93 },
    { date: 'Oct 27', attendance: 95 },
    { date: 'Oct 28', attendance: 92 },
  ],
  attendanceByClass: [
    { subject: 'Calculus 101', attendance: 91 },
    { subject: 'Physics', attendance: 90 },
    { subject: 'Data Structures', attendance: 89 },
    { subject: 'History', attendance: 95 },
    { subject: 'Literature', attendance: 85 },
  ]
}


export const studentAnalyticsData = {
  overallAttendance: 95,
  classesAttended: 28,
  totalClasses: 30,
  attendanceStreak: 15,
  attendanceHistory: [
    { week: 'Sep 1-7', attendance: 100 },
    { week: 'Sep 8-14', attendance: 90 },
    { week: 'Sep 15-21', attendance: 100 },
    { week: 'Sep 22-28', attendance: 100 },
    { week: 'Sep 29-Oct 5', attendance: 80 },
    { week: 'Oct 6-12', attendance: 100 },
    { week: 'Oct 13-19', attendance: 100 },
    { week: 'Oct 20-26', attendance: 95 },
  ],
  attendanceBySubject: [
    { subject: 'Calculus 101', attendance: 92 },
    { subject: 'Literature', attendance: 98 },
    { subject: 'Psychology', attendance: 90 },
    { subject: 'Art History', attendance: 100 },
  ]
}
