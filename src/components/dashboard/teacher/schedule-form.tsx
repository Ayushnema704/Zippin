"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, Loader2, Upload, Wand2 } from 'lucide-react';
import { assistScheduleInput } from '@/ai/flows/schedule-input-assistance';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { teacherClasses } from '@/lib/data';

const formSchema = z.object({
  subject: z.string().min(2, { message: 'Subject must be at least 2 characters.' }),
  semester: z.string().min(2, { message: 'Semester must be at least 2 characters.' }),
  date: z.date({ required_error: 'A date is required.' }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Invalid time format (HH:MM).' }),
});

export function ScheduleForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      semester: '',
      time: '',
    },
  });

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const dataUri = reader.result as string;
        const result = await assistScheduleInput({ scheduleFileDataUri: dataUri });
        
        form.setValue('subject', result.subject, { shouldValidate: true });
        form.setValue('semester', result.semester, { shouldValidate: true });
        
        if (result.date) {
            const parsedDate = new Date(result.date);
            if (!isNaN(parsedDate.getTime())) {
                form.setValue('date', parsedDate, { shouldValidate: true });
            }
        }

        if (result.time) {
            // Attempt to format time to HH:MM if possible
            const timeMatch = result.time.match(/(\d{1,2}):(\d{2})/);
            if (timeMatch) {
                const hour = timeMatch[1].padStart(2, '0');
                const minute = timeMatch[2];
                form.setValue('time', `${hour}:${minute}`, { shouldValidate: true });
            } else {
                form.setValue('time', '10:00', { shouldValidate: true }); // Fallback
            }
        }
        
        toast({
          title: "AI Assistant",
          description: "Schedule details have been pre-populated from your file.",
        });

      } catch (error) {
        console.error("AI processing failed:", error);
        toast({
          variant: "destructive",
          title: "AI Error",
          description: "Could not process the file. Please enter details manually.",
        });
      } finally {
        setIsProcessing(false);
      }
    };
    reader.onerror = (error) => {
        console.error("File reading failed:", error);
        toast({
          variant: "destructive",
          title: "File Error",
          description: "Could not read the uploaded file.",
        });
        setIsProcessing(false);
    };
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newClass = {
        id: `${values.subject.toLowerCase().replace(/\s/g, '-')}-${Date.now()}`,
        subject: values.subject,
        semester: values.semester,
        date: values.date.toISOString().split('T')[0],
        time: values.time,
        attendees: 0,
        totalStudents: 30, // Default value
    };
    teacherClasses.unshift(newClass);
    toast({
      title: "Class Created!",
      description: `The class "${values.subject}" has been added to your schedule.`,
    });
    router.push('/teacher/dashboard');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-2">
            <h3 className="text-lg font-medium flex items-center gap-2">
                <Wand2 className="text-accent" />
                AI-Powered Assistance
            </h3>
            <div className="relative">
                <Button asChild variant="outline" className="w-full">
                    <label htmlFor="schedule-file" className="cursor-pointer">
                        {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                        {isProcessing ? 'Processing...' : 'Upload Schedule (PDF/Image)'}
                    </label>
                </Button>
                <Input id="schedule-file" type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} accept="image/*,application/pdf" disabled={isProcessing} />
            </div>
            {fileName && <p className="text-sm text-muted-foreground">Uploaded: {fileName}</p>}
            <FormDescription>
                Upload a schedule file and our AI will attempt to fill in the details for you.
            </FormDescription>
        </div>
        
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Calculus 101" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="semester"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Semester</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Fall 2024" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date(new Date().setHours(0,0,0,0))
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time (24-hour format)</FormLabel>
                  <FormControl>
                    <Input type="time" placeholder="HH:MM" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        
        <Button type="submit" className="w-full md:w-auto">Create Class Session</Button>
      </form>
    </Form>
  );
}
