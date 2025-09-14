"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, QrCode, Scan, CameraOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

type ScanState = "idle" | "scanning" | "verifying" | "success" | "denied";
type ToastInfo = {
  title: string;
  description: string;
  variant?: "default" | "destructive";
};

export function QrScanner() {
  const [state, setState] = useState<ScanState>("idle");
  const [progress, setProgress] = useState(0);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [toastInfo, setToastInfo] = useState<ToastInfo | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (toastInfo) {
      toast({
        title: toastInfo.title,
        description: toastInfo.description,
        variant: toastInfo.variant,
      });
      setToastInfo(null); 
    }
  }, [toastInfo, toast]);

  useEffect(() => {
    if (state !== 'scanning') {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      return;
    }

    let isMounted = true;

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (isMounted) {
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        if (isMounted) {
          setHasCameraPermission(false);
          setState('denied');
        }
      }
    };

    getCameraPermission();

    return () => {
      isMounted = false;
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [state]);

  const startScan = () => {
    setState("scanning");
  };

  const simulateScan = () => {
    setState("verifying");
    setProgress(0);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) {
          clearInterval(timer);
          setState("success");
          setToastInfo({
            title: "Success!",
            description: "Attendance marked for Calculus 101.",
          });
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };
  
  const reset = () => {
    setState("idle");
    setProgress(0);
    setHasCameraPermission(null);
  }

  const renderContent = () => {
    switch (state) {
      case "success":
        return (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <CheckCircle2 className="w-24 h-24 text-green-500 mb-6 scale-in" />
            <h2 className="text-2xl font-bold text-foreground">Attendance Marked!</h2>
            <p className="text-muted-foreground mt-2">You're all set for Calculus 101.</p>
            <div className="flex gap-4 mt-8">
              <Button onClick={() => router.push('/student/dashboard')}>Back to Dashboard</Button>
              <Button variant="outline" onClick={reset}>Scan Another</Button>
            </div>
          </div>
        );
      case "verifying":
        return (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Verifying...</h2>
            <p className="text-muted-foreground mb-6">Please wait while we confirm your attendance.</p>
            <Progress value={progress} className="w-full max-w-sm" />
          </div>
        );
      case "scanning":
        return (
          <div className="relative w-full aspect-square max-w-sm mx-auto overflow-hidden rounded-lg bg-black">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {hasCameraPermission === false && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white p-4">
                    <CameraOff className="w-16 h-16 mb-4" />
                    <h3 className="text-xl font-bold">Camera Access Denied</h3>
                    <p className="text-center mt-2">Please enable camera permissions in your browser settings to scan the QR code.</p>
                </div>
            )}
            <div className="absolute inset-0">
                <div className="scanner-overlay">
                    <div></div>
                </div>
                <div className="scanner-line"></div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
               <p className="text-white text-sm text-center bg-black/50 rounded-md py-1">Align QR code within the frame</p>
              <Button className="w-full" onClick={simulateScan} disabled={!hasCameraPermission}>Simulate Scan</Button>
            </div>
          </div>
        );
    case "denied":
        return (
            <div className="flex flex-col items-center justify-center text-center p-8">
                <CameraOff className="w-24 h-24 text-destructive mb-6" />
                <h2 className="text-2xl font-bold text-foreground">Camera Access Required</h2>
                <p className="text-muted-foreground mt-2 max-w-xs">
                    To scan a QR code, you need to grant camera permissions.
                </p>
                 <Alert variant="destructive" className="mt-6 text-left">
                    <AlertTitle>Permission Denied</AlertTitle>
                    <AlertDescription>
                        Please enable camera permissions for this site in your browser settings and try again.
                    </AlertDescription>
                </Alert>
                <Button size="lg" className="mt-8" onClick={reset}>
                    Go Back
                </Button>
            </div>
        )
      case "idle":
      default:
        return (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <QrCode className="w-24 h-24 text-primary mb-6" />
            <h2 className="text-2xl font-bold text-foreground">Ready to Scan</h2>
            <p className="text-muted-foreground mt-2 max-w-xs">
              Press the button below to activate your camera and scan the attendance QR code.
            </p>
            <Button size="lg" className="mt-8" onClick={startScan}>
              <Scan className="mr-2 h-5 w-5" /> Start Scanning
            </Button>
          </div>
        );
    }
  };

  return (
    <Card className="w-full max-w-lg mx-auto overflow-hidden">
      <CardContent className="p-0">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
