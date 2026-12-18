import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Stethoscope } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Doctor Consultation — Skin Nutrients Scanner" },
      { name: "description", content: "Get in touch with the Skin Nutrients Scanner team or find guidance on consulting a real dermatologist." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Get in touch</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Questions about the project or need to consult a real dermatologist? We're here to help.</p>
        </header>

        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <InfoRow icon={Mail} title="Email" value="support@skinnutrientsscanner.edu" />
            <InfoRow icon={Phone} title="Phone" value="+1 (555) 123-4567" />
            <InfoRow icon={MapPin} title="Address" value="Faculty of Medicine, 123 Health Ave." />
            <div className="rounded-2xl bg-[image:var(--gradient-hero)] p-6 text-primary-foreground shadow-[var(--shadow-soft)]">
              <Stethoscope className="mb-3 h-7 w-7" />
              <h3 className="text-lg font-semibold">Need a real dermatologist?</h3>
              <p className="mt-1 text-sm text-primary-foreground/85">For any persistent, painful, or rapidly changing skin condition — especially suspected melanoma — please consult a licensed dermatologist in person.</p>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
          >
            <Field label="Name"><input required className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none" placeholder="Jane Doe" /></Field>
            <Field label="Email"><input required type="email" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none" placeholder="jane@example.com" /></Field>
            <Field label="Subject"><input className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none" placeholder="Question about a scan" /></Field>
            <Field label="Message"><textarea required rows={5} className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none" placeholder="How can we help?" /></Field>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02]">
              <Send className="h-4 w-4" /> Send message
            </button>
            {sent && <p className="text-center text-sm text-primary">Thanks — we'll get back to you shortly.</p>}
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function InfoRow({ icon: Icon, title, value }: { icon: React.ComponentType<{ className?: string }>; title: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[image:var(--gradient-hero)] text-primary-foreground"><Icon className="h-5 w-5" /></div>
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{title}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}