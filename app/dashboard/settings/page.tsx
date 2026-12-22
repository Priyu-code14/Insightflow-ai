import { SettingsForm } from "@/components/forms/settings-form";
import { PageHeader } from "@/components/layout/page-header";
import { getContext } from "@/services/workspace";

export default async function SettingsPage() {
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const { data } = await context.supabase.from("profiles").select("full_name, email_notifications").eq("id", context.userId).single();
  return (
    <>
      <PageHeader title="Settings" note="Profile and preferences." />
      <SettingsForm email={context.email} values={{ full_name: data?.full_name ?? "", email_notifications: data?.email_notifications ?? false }} />
    </>
  );
}
