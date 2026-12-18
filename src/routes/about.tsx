import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { diseases } from "@/lib/diseases";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Skin Diseases — Skin Nutrients Scanner" },
      { name: "description", content: "Learn about common skin diseases — symptoms, causes, precautions and remedies — explained clearly for students." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const [open, setOpen] = useState<string | null>(diseases[0].id);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">About skin diseases</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">A concise reference of common dermatological conditions for biology and medical students.</p>
        </header>

        <div className="space-y-4">
          {diseases.map((d) => {
            const isOpen = open === d.id;
            return (
              <div key={d.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
                <button
                  onClick={() => setOpen(isOpen ? null : d.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-lg font-semibold">{d.name}</h2>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${d.severity === "Serious" ? "bg-destructive/10 text-destructive" : d.severity === "Moderate" ? "bg-primary/10 text-primary" : "bg-secondary/40 text-secondary-foreground"}`}>{d.severity}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{d.shortDescription}</p>
                  </div>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="grid gap-6 border-t border-border bg-muted/30 px-6 py-6 md:grid-cols-3">
                    <Section title="Symptoms" items={d.symptoms} />
                    <Section title="Precautions" items={d.precautions} />
                    <Section title="Remedies" items={d.remedies} />
                    <p className="md:col-span-3 rounded-xl bg-primary/10 px-4 py-3 text-sm text-primary">
                      <strong>When to see a doctor:</strong> {d.seeDoctor}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <ul className="mt-2 space-y-1.5 text-sm">
        {items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{i}</li>)}
      </ul>
    </div>
  );
}