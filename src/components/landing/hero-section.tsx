'use client';
import Link from 'next/link';
import { School, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';

export function HeroSection() {
  const teacherCardRef = useRef<HTMLDivElement>(null);
  const studentCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const apply3dEffect = (cardRef: React.RefObject<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY, currentTarget } = e;
        const { left, top, width, height } = (
          currentTarget as HTMLElement
        ).getBoundingClientRect();
        const x = (clientX - left - width / 2) / (width / 2);
        const y = (clientY - top - height / 2) / (height / 2);
        card.style.transform = `rotateY(${x * 10}deg) rotateX(${
          -y * 10
        }deg) scale(1.05)`;
        card.style.transition = 'transform 0.1s ease';
      };

      const handleMouseLeave = () => {
        card.style.transform = 'rotateY(0) rotateX(0) scale(1)';
        card.style.transition = 'transform 0.5s ease';
      };

      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    };

    const cleanupTeacher = apply3dEffect(teacherCardRef);
    const cleanupStudent = apply3dEffect(studentCardRef);

    return () => {
      if (cleanupTeacher) cleanupTeacher();
      if (cleanupStudent) cleanupStudent();
    };
  }, []);

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center py-16 sm:py-24">
      <h1
        className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        Effortless Attendance Tracking
      </h1>
      <p
        className="mt-4 max-w-2xl text-lg text-muted-foreground fade-in-up"
        style={{ animationDelay: '0.4s' }}
      >
        Zippin streamlines classroom attendance with secure, time-sensitive QR
        codes. Focus on teaching, not on roll-calling.
      </p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl perspective-container">
        <div
          ref={teacherCardRef}
          className="preserve-3d fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <Card className="text-left transition-all duration-300 h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <School className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">
                  For Teachers
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Generate dynamic QR codes, manage schedules with AI, and get
                instant attendance reports.
              </p>
              <Button asChild className="w-full">
                <Link href="/login/teacher">Teacher Portal</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <div
          ref={studentCardRef}
          className="preserve-3d fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          <Card className="text-left transition-all duration-300 h-full">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <User className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">
                  For Students
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Simply scan the QR code to mark your attendance. A quick,
                secure, and hassle-free way to check in.
              </p>
              <Button
                asChild
                variant="secondary"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/login/student">Student Portal</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
