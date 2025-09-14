import { AuthLayout } from "@/components/auth-layout";
import { StudentLoginForm } from "@/components/auth/student-login-form";

export default function StudentLoginPage() {
  return (
    <AuthLayout>
      <StudentLoginForm />
    </AuthLayout>
  );
}
