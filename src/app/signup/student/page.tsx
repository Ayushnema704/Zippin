import { AuthLayout } from "@/components/auth-layout";
import { StudentSignupForm } from "@/components/auth/student-signup-form";

export default function StudentSignupPage() {
  return (
    <AuthLayout>
      <StudentSignupForm />
    </AuthLayout>
  );
}
