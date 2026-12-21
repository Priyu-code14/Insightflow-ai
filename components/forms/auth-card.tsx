"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { FormState } from "@/lib/auth/actions";

type Props = {
  title: string;
  fields: ("name" | "email" | "password")[];
  submitLabel: string;
  action: (state: FormState, form: FormData) => Promise<FormState>;
};

const labels = { name: "Full name", email: "Email", password: "Password" };

export function AuthCard({ title, fields, submitLabel, action }: Props) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center p-4">
      <Card className="space-y-4">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <form action={formAction} className="space-y-4">
          {fields.map((field) => (
            <label key={field} className="block text-sm">{labels[field]}
              <input name={field} required type={field === "name" ? "text" : field} className="mt-1 h-10 w-full rounded-control border border-border bg-background px-3" />
            </label>
          ))}
          <p role="status" className="text-sm text-warning">{state.message}</p>
          <Button type="submit" disabled={pending} className="w-full">{pending ? "Please wait…" : submitLabel}</Button>
        </form>
        <p className="flex justify-between text-sm text-primary">
          <Link href="/login">Log in</Link><Link href="/signup">Sign up</Link><Link href="/forgot-password">Forgot password?</Link>
        </p>
      </Card>
    </main>
  );
}
