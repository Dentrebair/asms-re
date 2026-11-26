"use client";

import { Button } from "@astryxdesign/core/Button";
import { SectionHeader } from "./ui";
import { Selector } from "@astryxdesign/core/Selector";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Mail, User } from "lucide-react";

const ROLE_OPTIONS = [
  { value: "editor", label: "Editor — properties & products" },
  { value: "owner", label: "Owner — also manages staff" },
];
// Super admins are added by SQL and only ever see their own row here (other staff can't see it at all).
const SUPER_OPTION = [{ value: "super", label: "Super admin" }];
import { useEffect, useState, type FormEvent } from "react";
import { explain, supabase, type StaffRow } from "./lib";

type Notify = (message: string, tone?: "ok" | "error") => void;

export function StaffAdmin({ me, notify }: { me: StaffRow; notify: Notify }) {
  const [rows, setRows] = useState<StaffRow[] | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<StaffRow["role"]>("editor");

  async function load() {
    const { data, error } = await supabase().from("staff").select("*").order("created_at");
    if (error) notify(explain(error), "error");
    else setRows(data as StaffRow[]);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect -- load once on open
  useEffect(() => { void load(); }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    const { error } = await supabase().from("staff").insert({ email: email.trim().toLowerCase(), name: name.trim() || null, role });
    if (error) return notify(explain(error), "error");
    notify(`${email} added. Now invite them from Supabase so they can set a password (see the note below).`);
    setEmail(""); setName(""); setRole("editor");
    void load();
  }

  async function changeRole(row: StaffRow, next: StaffRow["role"]) {
    const { error } = await supabase().from("staff").update({ role: next }).eq("email", row.email);
    if (error) return notify(explain(error), "error");
    void load();
  }

  async function remove(row: StaffRow) {
    if (!confirm(`Remove ${row.email} from staff? They will no longer be able to edit the website.`)) return;
    const { error } = await supabase().from("staff").delete().eq("email", row.email);
    if (error) return notify(explain(error), "error");
    notify(`${row.email} removed.`);
    void load();
  }

  return (
    <section>
      <SectionHeader title="Staff" count={rows ? rows.length : null} description="Who can sign in to this panel. Editors manage properties and products; owners also manage staff." />
      {rows && (
        <ul className="adm-list adm-staff">
          {rows.map((r) => (
            <li key={r.email}>
              <div className="adm-list-main"><strong>{r.name || r.email}</strong><span>{r.email}{r.email === me.email && " (you)"}</span></div>
              <div className="adm-list-actions">
                <Selector label={`Role for ${r.email}`} isLabelHidden size="sm" value={r.role} isDisabled={r.email === me.email || r.role === "super"} options={r.role === "super" ? SUPER_OPTION : ROLE_OPTIONS} onChange={(v) => changeRole(r, v as StaffRow["role"])} />
                <Button type="button" isDisabled={r.email === me.email || r.role === "super"} onClick={() => remove(r)} variant="destructive" label="Remove" />
              </div>
            </li>
          ))}
        </ul>
      )}
      <form className="adm-form adm-staff-add" onSubmit={add}>
        <fieldset><legend>Add a staff member</legend>
          <div className="adm-field"><TextInput label="Email" type="email" isRequired value={email} onChange={setEmail} startIcon={Mail} /></div>
          <div className="adm-field"><TextInput label="Name" isOptional value={name} onChange={setName} startIcon={User} /></div>
          <div className="adm-field"><Selector label="Role" value={role} options={[{ value: "editor", label: "Editor" }, { value: "owner", label: "Owner" }]} onChange={(v) => setRole(v as StaffRow["role"])} /></div>
          <div className="adm-inline adm-wide"><Button type="submit" variant="primary" label="Add to staff" /></div>
        </fieldset>
      </form>
      <p className="adm-note">
        <strong>Then send them a login:</strong> in Supabase go to <em>Authentication → Users → Invite user</em> and enter the same email.
        They’ll get an email with a link back to this page to choose a password.
      </p>
    </section>
  );
}
