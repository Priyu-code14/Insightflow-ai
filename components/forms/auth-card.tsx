import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Props = { title: string; fields: ("name" | "email" | "password")[]; action: string };

const labels = { name: "Full name", email: "Email", password: "Password" };

export function AuthCard({ title, fields, action }: Props) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center p-4">
      <Card className="space-y-4">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-warning">Accounts are not connected yet. This arrives in Phase 4.</p>
        {fields.map((field) => (
          <label key={field} className="block text-sm">{labels[field]}
            <input name={field} type={field === "name" ? "text" : field} disabled className="mt-1 h-10 w-full rounded-control border border-border bg-background px-3" />
          </label>
        ))}
        <Button disabled className="w-full">{action}</Button>
        <p className="flex justify-between text-sm text-primary">
          <Link href="/login">Log in</Link><Link href="/signup">Sign up</Link><Link href="/forgot-password">Forgot password?</Link>
        </p>
      </Card>
    </main>
  );
}
