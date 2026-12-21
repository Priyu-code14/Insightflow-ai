import { AuthCard } from "@/components/forms/auth-card";

export default function Page() {
  return <AuthCard title="Create your account" fields={["name", "email", "password"]} action="Sign up" />;
}
