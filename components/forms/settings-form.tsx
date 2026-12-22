"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { saveProfile } from "@/lib/actions/workspace";
import { profileSchema, type Profile } from "@/lib/validations";

export function SettingsForm({ values, email }: { values: Profile; email?: string }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Profile>({ resolver: zodResolver(profileSchema), defaultValues: values });
  const [message, setMessage] = useState("");
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const field = "mt-1 h-10 w-full rounded-control border border-border bg-background px-3";

  return (
    <Card className="max-w-md">
      <form onSubmit={handleSubmit(async (data) => setMessage(await saveProfile(data)))} className="space-y-4">
        <p className="text-sm text-muted">Signed in as {email}</p>
        <label className="block text-sm">Full name<input {...register("full_name")} className={field} /></label>
        <p role="alert" className="text-sm text-danger">{errors.full_name?.message}</p>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("email_notifications")} /> Email notifications (preference only, no emails are sent)</label>
        <label className="block text-sm">Theme (saved in this browser)
          <select value={mounted ? theme : "system"} onChange={(e) => setTheme(e.target.value)} className={field}>
            <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
          </select>
        </label>
        <Button type="submit" disabled={isSubmitting}>Save changes</Button>
        <p role="status" className="text-sm">{message}</p>
      </form>
    </Card>
  );
}
