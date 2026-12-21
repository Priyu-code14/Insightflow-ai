import { AuthCard } from "@/components/forms/auth-card";
import { signup } from "@/lib/auth/actions";

export default function Page() {
  return <AuthCard title="Create your account" fields={["name", "email", "password"]} submitLabel="Sign up" action={signup} />;
}
