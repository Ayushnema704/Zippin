import { AuthLayout } from "@/components/auth-layout";
import { TeacherLoginForm } from "@/components/auth/teacher-login-form";

export default function TeacherLoginPage() {
  return (
    <AuthLayout>
      <TeacherLoginForm />
    </AuthLayout>
  );
}
