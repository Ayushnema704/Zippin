import {
  Zap,
  BarChart2,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const features = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Dynamic QR Codes',
    description:
      'Generate unique, time-sensitive QR codes for each class session to prevent sharing and ensure accurate check-ins.',
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-primary" />,
    title: 'Instant Reporting',
    description:
      'Access real-time attendance data and export comprehensive reports, saving hours of administrative work.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Secure & Reliable',
    description:
      'Built with security in mind, ensuring student data is protected and attendance records are tamper-proof.',
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'AI Schedule Assistant',
    description:
      'Automatically populate class details by simply uploading your existing schedule file. Let AI do the data entry.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">
            Everything You Need for Seamless Attendance
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore the powerful features that make Zippin the best choice for
            modern classrooms.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-neu-lg">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}