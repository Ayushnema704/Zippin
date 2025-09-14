import { FileText, ScanLine, LogIn } from 'lucide-react';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">
            Get Started in Three Simple Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Zippin is incredibly easy to use. Here's how to get up and running
            in minutes.
          </p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          <div className="text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto shadow-neu-md">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold">1. Create Session</h3>
            <p className="mt-2 text-muted-foreground">
              Teachers create a new class session, either manually or by
              uploading a schedule file with our AI assistant.
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto shadow-neu-md">
              <ScanLine className="w-8 h-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold">2. Scan QR Code</h3>
            <p className="mt-2 text-muted-foreground">
              A unique, time-sensitive QR code is displayed. Students simply
              open the app and scan the code to check in.
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto shadow-neu-md">
              <LogIn className="w-8 h-8" />
            </div>
            <h3 className="mt-6 text-xl font-bold">3. Track Attendance</h3>
            <p className="mt-2 text-muted-foreground">
              Attendance is recorded instantly. Teachers can view live data and
              access detailed reports anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
