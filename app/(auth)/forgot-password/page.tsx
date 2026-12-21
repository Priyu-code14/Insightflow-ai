import { AuthCard } from "@/components/forms/auth-card";

export default function Page() {
  return <AuthCard title="Reset your password" fields={["email"]} action="Send reset link" />;
}
