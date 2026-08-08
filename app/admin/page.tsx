"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { createClient, Session } from "@supabase/supabase-js";
import { defaultContent, Project, SiteContent } from "@/lib/default-content";

type Message = { id: string; name: string; email: string; message: string; created_at: string };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";

export default function AdminPage() {
  const supabase = useMemo(() => url && key ? createClient(url, key) : null, []);
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [messages, setMessages] = useState<Message[]>([]);
  const [tab, setTab] = useState<"profile" | "projects" | "inbox">("profile");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!session) return;
    api("/api/content").then((res) => res.ok ? res.json() : Promise.reject()).then(setContent).catch(() => setNotice("This account is not authorized or setup is incomplete."));
  }, [session]);

  async function api(path: string, options: RequestInit = {}) {
    return fetch(path, { ...options, headers: { ...(options.headers || {}), Authorization: `Bearer ${session?.access_token || ""}` } });
  }

  async function login(event: FormEvent) {
    event.preventDefault(); setNotice("");
    if (!supabase) return setNotice("Add Supabase environment variables first.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setNotice(error.message);
  }

  async function save() {
    setBusy(true); setNotice("");
    const response = await api("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(content) });
    const body = await response.json();
    setNotice(response.ok ? "Changes saved. Refresh the website to see them." : body.error || "Save failed");
    setBusy(false);
  }

  async function loadInbox() {
    setTab("inbox");
    const response = await api("/api/contact");
    if (response.ok) setMessages(await response.json());
  }

  async function upload(file: File, kind: "profile" | "project" | "cv", projectIndex?: number) {
    setBusy(true); setNotice("Uploading...");
    const form = new FormData(); form.append("file", file); form.append("kind", kind === "cv" ? "cv" : "image");
    const response = await api("/api/upload", { method: "POST", body: form });
    const body = await response.json();
    if (!response.ok) setNotice(body.error || "Upload failed");
    else if (kind === "profile") setContent((old) => ({ ...old, profile: { ...old.profile, photoUrl: body.url } }));
    else if (kind === "cv") setContent((old) => ({ ...old, profile: { ...old.profile, cvUrl: body.url } }));
    else if (projectIndex !== undefined) updateProject(projectIndex, "imageUrl", body.url);
    if (response.ok) setNotice("Uploaded. Click Save changes to publish it.");
    setBusy(false);
  }

  function updateProfile(field: keyof SiteContent["profile"], value: string) {
    setContent((old) => ({ ...old, profile: { ...old.profile, [field]: value } }));
  }
  function updateProject(index: number, field: keyof Project, value: string) {
    setContent((old) => ({ ...old, projects: old.projects.map((p, i) => i === index ? { ...p, [field]: value } : p) }));
  }

  if (!session) return (
    <main className="adminLogin">
      <form onSubmit={login} className="loginCard">
        <a href="/" className="brand">HB<span>.</span></a>
        <p className="eyebrow">PRIVATE DASHBOARD</p>
        <h1>Welcome back.</h1>
        <p>Sign in with your authorized Supabase admin account.</p>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button className="button primary" type="submit">Sign in</button>
        {notice && <div className="notice">{notice}</div>}
        <a href="/" className="backLink">← Back to website</a>
      </form>
    </main>
  );

  return (
    <main className="adminShell">
      <aside className="adminAside">
        <a href="/" className="brand">HB<span>.</span></a>
        <nav>
          <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>Profile & skills</button>
          <button className={tab === "projects" ? "active" : ""} onClick={() => setTab("projects")}>Projects</button>
          <button className={tab === "inbox" ? "active" : ""} onClick={loadInbox}>Inbox</button>
        </nav>
        <div className="asideBottom"><a href="/" target="_blank">View website ↗</a><button onClick={() => supabase?.auth.signOut()}>Sign out</button></div>
      </aside>
      <section className="adminMain">
        <div className="adminTop"><div><p className="eyebrow">CONTENT MANAGEMENT</p><h1>{tab === "profile" ? "Profile & skills" : tab === "projects" ? "Projects" : "Contact inbox"}</h1></div>{tab !== "inbox" && <button disabled={busy} className="button primary" onClick={save}>{busy ? "Working..." : "Save changes"}</button>}</div>
        {notice && <div className="notice">{notice}</div>}

        {tab === "profile" && <div className="adminGrid">
          <div className="panel">
            <h2>Personal information</h2>
            <div className="fieldGrid">
              <Field label="Display name" value={content.profile.displayName} onChange={(v) => updateProfile("displayName", v)} />
              <Field label="Professional title" value={content.profile.headline} onChange={(v) => updateProfile("headline", v)} />
              <Field label="Location" value={content.profile.location} onChange={(v) => updateProfile("location", v)} />
              <Field label="Main focus" value={content.profile.focus} onChange={(v) => updateProfile("focus", v)} />
              <Field label="Availability line" value={content.profile.availability} onChange={(v) => updateProfile("availability", v)} wide />
              <Field label="Short intro" value={content.profile.bio} onChange={(v) => updateProfile("bio", v)} wide area />
              <Field label="About me" value={content.profile.about} onChange={(v) => updateProfile("about", v)} wide area />
              <Field label="Public email" value={content.profile.email} onChange={(v) => updateProfile("email", v)} />
              <Field label="Phone" value={content.profile.phone} onChange={(v) => updateProfile("phone", v)} />
              <Field label="WhatsApp number" value={content.profile.whatsapp} onChange={(v) => updateProfile("whatsapp", v)} />
              <Field label="GitHub URL" value={content.profile.githubUrl} onChange={(v) => updateProfile("githubUrl", v)} />
              <Field label="LinkedIn URL" value={content.profile.linkedinUrl} onChange={(v) => updateProfile("linkedinUrl", v)} />
            </div>
          </div>
          <div className="panel">
            <h2>Photo & CV</h2>
            <div className="uploadGrid">
              <label className="uploadBox">Profile photo<input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "profile")} /><span>{content.profile.photoUrl ? "Replace image" : "Choose image"}</span></label>
              <label className="uploadBox">CV / Resume<input type="file" accept="application/pdf" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "cv")} /><span>{content.profile.cvUrl ? "Replace PDF" : "Choose PDF"}</span></label>
            </div>
          </div>
          <div className="panel">
            <div className="panelHeading"><h2>Skills</h2><button onClick={() => setContent((old) => ({ ...old, skills: [...old.skills, { name: "New skill", level: "Description" }] }))}>+ Add skill</button></div>
            <div className="repeatList">{content.skills.map((skill, index) => <div className="repeatRow" key={index}><input value={skill.name} onChange={(e) => setContent((old) => ({ ...old, skills: old.skills.map((s, i) => i === index ? { ...s, name: e.target.value } : s) }))} /><input value={skill.level} onChange={(e) => setContent((old) => ({ ...old, skills: old.skills.map((s, i) => i === index ? { ...s, level: e.target.value } : s) }))} /><button onClick={() => setContent((old) => ({ ...old, skills: old.skills.filter((_, i) => i !== index) }))}>×</button></div>)}</div>
          </div>
        </div>}

        {tab === "projects" && <div className="adminGrid">
          <div className="panelHeading"><p>Manage all portfolio projects.</p><button onClick={() => setContent((old) => ({ ...old, projects: [...old.projects, { id: crypto.randomUUID(), title: "New project", description: "", technologies: "", liveUrl: "", githubUrl: "", imageUrl: "" }] }))}>+ Add project</button></div>
          {content.projects.map((project, index) => <div className="panel projectEditor" key={project.id}>
            <div className="panelHeading"><h2>{index + 1}. {project.title}</h2><button className="danger" onClick={() => setContent((old) => ({ ...old, projects: old.projects.filter((_, i) => i !== index) }))}>Remove</button></div>
            <div className="fieldGrid">
              <Field label="Project title" value={project.title} onChange={(v) => updateProject(index, "title", v)} />
              <Field label="Technologies" value={project.technologies} onChange={(v) => updateProject(index, "technologies", v)} />
              <Field label="Description" value={project.description} onChange={(v) => updateProject(index, "description", v)} wide area />
              <Field label="Live URL" value={project.liveUrl} onChange={(v) => updateProject(index, "liveUrl", v)} />
              <Field label="GitHub URL" value={project.githubUrl} onChange={(v) => updateProject(index, "githubUrl", v)} />
              <label className="uploadBox wide">Project image<input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "project", index)} /><span>{project.imageUrl ? "Replace image" : "Choose image"}</span></label>
            </div>
          </div>)}
        </div>}

        {tab === "inbox" && <div className="inboxList">{messages.length ? messages.map((message) => <article className="messageCard" key={message.id}><div><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a></div><time>{new Date(message.created_at).toLocaleString()}</time><p>{message.message}</p></article>) : <div className="emptyState">No messages yet.</div>}</div>}
      </section>
    </main>
  );
}

function Field({ label, value, onChange, wide, area }: { label: string; value: string; onChange: (value: string) => void; wide?: boolean; area?: boolean }) {
  return <label className={wide ? "wide" : ""}>{label}{area ? <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} /> : <input value={value} onChange={(e) => onChange(e.target.value)} />}</label>;
}
