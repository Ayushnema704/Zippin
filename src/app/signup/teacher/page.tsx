import { AuthLayout } from "@/components/auth-layout";
import { TeacherSignupForm } from "@/components/auth/teacher-signup-form";

export default function TeacherSignupPage() {
  return (
    <AuthLayout>
      <TeacherSignupForm />
    </AuthLayout>
  );
}
