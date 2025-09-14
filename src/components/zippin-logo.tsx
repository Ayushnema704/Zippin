import { QrCode } from 'lucide-react';

export function ZippinLogo() {
  return (
    <div className="flex items-center gap-2">
      <QrCode className="h-8 w-8 text-primary" />
      <span className="text-2xl font-bold text-primary">Zippin</span>
    </div>
  );
}
