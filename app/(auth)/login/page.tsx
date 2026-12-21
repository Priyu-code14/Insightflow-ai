import { AuthCard } from "@/components/forms/auth-card";
import { login } from "@/lib/auth/actions";

export default function Page() {
  return <AuthCard title="Log in" fields={["email", "password"]} submitLabel="Log in" action={login} />;
}
