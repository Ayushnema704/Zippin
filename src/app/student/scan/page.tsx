import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { QrScanner } from "@/components/dashboard/student/qr-scanner";

export default function ScanPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader userType="student" />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 md:gap-8 md:p-8">
        <QrScanner />
      </main>
    </div>
  );
}
