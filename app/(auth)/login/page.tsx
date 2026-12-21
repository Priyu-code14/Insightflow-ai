import { AuthCard } from "@/components/forms/auth-card";

export default function Page() {
  return <AuthCard title="Log in" fields={["email", "password"]} action="Log in" />;
}
