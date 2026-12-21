"use server";

import { redirect } from "next/navigation";
import { parseEnv } from "@/lib/env";
import { schemas } from "./schemas";
import { createClient } from "./server";

export type FormState = { message: string };

async function prepare<K extends keyof typeof schemas>(kind: K, form: FormData) {
  const parsed = schemas[kind].safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the form" } as const;
  const supabase = await createClient();
  if (!supabase) return { error: "Accounts are not configured on this server." } as const;
  return { supabase, data: parsed.data as ReturnType<(typeof schemas)[K]["parse"]> } as const;
}

const callback = (next: string) => `${parseEnv(process.env).NEXT_PUBLIC_APP_URL}/auth/callback?next=${next}`;

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const p = await prepare("login", form);
  if ("error" in p) return { message: p.error! };
  const { error } = await p.supabase.auth.signInWithPassword(p.data as { email: string; password: string });
  if (error) return { message: "Could not log in. Check your email and password." };
  redirect("/dashboard");
}

export async function signup(_: FormState, form: FormData): Promise<FormState> {
  const p = await prepare("signup", form);
  if ("error" in p) return { message: p.error! };
  const { name, email, password } = p.data as { name: string; email: string; password: string };
  const { data, error } = await p.supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: callback("/dashboard") } });
  if (error) return { message: "Could not create the account. Try again later." };
  if (data.session) redirect("/dashboard");
  return { message: "Check your email to confirm your account." };
}

export async function forgotPassword(_: FormState, form: FormData): Promise<FormState> {
  const p = await prepare("forgot", form);
  if ("error" in p) return { message: p.error! };
  const { error } = await p.supabase.auth.resetPasswordForEmail((p.data as { email: string }).email, { redirectTo: callback("/reset-password") });
  return { message: error ? "Could not send the email. Try again later." : "If that account exists, a reset link has been sent." };
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const p = await prepare("reset", form);
  if ("error" in p) return { message: p.error! };
  const { error } = await p.supabase.auth.updateUser(p.data as { password: string });
  if (error) return { message: "Could not change the password. Request a new link." };
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase?.auth.signOut();
  redirect("/login");
}
