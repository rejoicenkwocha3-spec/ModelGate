import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field } from "../ui";
import { updateProfile } from "../actions";
import { PasswordForm } from "./password";
export const metadata = { title: "Settings" };

export default async function Settings() {
  const db = await createClient(); const { data: { user } } = await db.auth.getUser();
  const { data: p } = await db.from("profiles").select("*").eq("id", user!.id).maybeSingle();
  return (
    <>
      <PageHead title="Settings" sub="Manage your profile and security." />
      <div className="grid max-w-4xl gap-6 md:grid-cols-2">
        <div className="card"><p className="mb-4 font-medium">Profile</p>
          <ActionForm action={updateProfile} submit="Save profile" reset={false}>
            <Field label="Email"><input value={user!.email ?? ""} disabled className="input opacity-60" readOnly /></Field>
            <Field label="Full name"><input name="name" defaultValue={p?.full_name ?? ""} className="input" /></Field>
            <Field label="Company"><input name="company" defaultValue={p?.company ?? ""} className="input" /></Field>
          </ActionForm></div>
        <div className="card"><p className="mb-4 font-medium">Change password</p><PasswordForm /></div>
      </div>
    </>
  );
}
