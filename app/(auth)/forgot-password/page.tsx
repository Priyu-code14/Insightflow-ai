import { AuthCard } from "@/components/forms/auth-card";
import { forgotPassword } from "@/lib/auth/actions";

export default function Page() {
  return <AuthCard title="Reset your password" fields={["email"]} submitLabel="Send reset link" action={forgotPassword} />;
}
