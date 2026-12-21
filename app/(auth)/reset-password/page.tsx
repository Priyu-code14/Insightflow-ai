import { AuthCard } from "@/components/forms/auth-card";
import { resetPassword } from "@/lib/auth/actions";

export default function Page() {
  return <AuthCard title="Choose a new password" fields={["password"]} submitLabel="Save password" action={resetPassword} />;
}
