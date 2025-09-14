"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

type QrGeneratorProps = {
  classId: string;
  subject: string;
};

const QR_REFRESH_INTERVAL = 6; // in seconds
const TOTAL_SESSION_DURATION = 120; // in seconds
const ANIMATION_INTERVAL = 2500; // in milliseconds
const ANIMATION_PATTERNS = 4;

export function QrGenerator({ classId, subject }: QrGeneratorProps) {
  const [sessionTimeLeft, setSessionTimeLeft] = useState(TOTAL_SESSION_DURATION);
  const [qrTimeLeft, setQrTimeLeft] = useState(QR_REFRESH_INTERVAL);
  const [qrData, setQrData] = useState('');
  const [animationPattern, setAnimationPattern] = useState(0);

  useEffect(() => {
    let qrIntervalId: NodeJS.Timeout;
  
    const generateQrData = () => {
      const data = {
        sessionId: `${classId}-${Date.now()}`,
        subject,
        teacherId: 'teacher@demo.com',
        timestamp: new Date().toISOString(),
        expires: new Date(Date.now() + QR_REFRESH_INTERVAL * 1000).toISOString(),
      };
      setQrData(JSON.stringify(data));
      setQrTimeLeft(QR_REFRESH_INTERVAL);
    };

    if (sessionTimeLeft > 0) {
      generateQrData(); // Initial generation
      qrIntervalId = setInterval(generateQrData, QR_REFRESH_INTERVAL * 1000);
    }

    return () => clearInterval(qrIntervalId);
  }, [classId, subject, sessionTimeLeft]);


  useEffect(() => {
    if (sessionTimeLeft <= 0) return;

    const sessionTimerId = setInterval(() => {
      setSessionTimeLeft(prevTime => Math.max(0, prevTime - 1));
    }, 1000);

    return () => clearInterval(sessionTimerId);
  }, [sessionTimeLeft]);
  
  useEffect(() => {
    if (sessionTimeLeft <= 0) return;
    
    let qrTimerId: NodeJS.Timeout;
    if(qrTimeLeft > 0) {
      qrTimerId = setInterval(() => {
          setQrTimeLeft(prevTime => Math.max(0, prevTime - 1));
      }, 1000);
    }

    return () => clearInterval(qrTimerId);
  }, [qrTimeLeft, sessionTimeLeft]);

  useEffect(() => {
      if (sessionTimeLeft <= 0) return;

      const animationTimerId = setInterval(() => {
          setAnimationPattern(prev => (prev + 1) % ANIMATION_PATTERNS);
      }, ANIMATION_INTERVAL);

      return () => clearInterval(animationTimerId);
  }, [sessionTimeLeft]);

  const qrProgress = (qrTimeLeft / QR_REFRESH_INTERVAL) * 100;
  
  const qrCodeUrl = qrData && sessionTimeLeft > 0
    ? `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=400x400&bgcolor=ffffff`
    : '';

  if (sessionTimeLeft <= 0) {
    return (
        <div className="flex flex-col items-center gap-6 p-8 bg-card rounded-lg shadow-lg max-w-md mx-auto">
            <h3 className="text-xl font-semibold text-center text-foreground">Session for <span className="text-primary">{subject}</span> has ended.</h3>
            <div className="w-[300px] h-[300px] bg-muted flex items-center justify-center rounded-lg">
                <p className="text-muted-foreground">Session Expired</p>
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-card rounded-lg shadow-lg max-w-md mx-auto">
      <h3 className="text-xl font-semibold text-center text-foreground">Scan to mark attendance for <span className="text-primary">{subject}</span></h3>
      
      <div className="relative p-4 border-4 border-dashed border-primary/20 rounded-lg">
        <div className="relative w-[300px] h-[300px]">
          {qrCodeUrl ? (
            <Image
              src={qrCodeUrl}
              alt="Class Session QR Code"
              width={300}
              height={300}
              priority
              key={qrData}
              className="absolute inset-0"
            />
          ) : (
            <div className="absolute inset-0 bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">Generating QR Code...</p>
            </div>
          )}
          <div 
            className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none"
            data-pattern={animationPattern}
          >
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="qr-anim-dot-container">
                <div className="qr-anim-dot"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="flex justify-between items-center text-sm text-muted-foreground">
            <div className='flex items-center gap-1.5'>
                <Clock className="w-4 h-4"/>
                <span>New code in</span>
            </div>
            <span className="font-mono font-semibold text-foreground">{qrTimeLeft}s</span>
        </div>
        <Progress value={qrProgress} className="h-2" />
        <p className="text-xs text-muted-foreground text-center pt-2">Session ends in: {Math.floor(sessionTimeLeft / 60)}m {sessionTimeLeft % 60}s</p>
      </div>
    </div>
  );
}
