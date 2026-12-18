import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, Image as ImageIcon } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { useHistory } from "@/lib/history";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Scan History — Skin Nutrients Scanner" },
      { name: "description", content: "Review your previous AI skin scans and predictions." },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const { items, clear } = useHistory();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Scan history</h1>
            <p className="mt-1 text-muted-foreground">Stored locally on your device.</p>
          </div>
          {items.length > 0 && (
            <button onClick={clear} className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" /> Clear all
            </button>
          )}
        </header>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card p-14 text-center shadow-[var(--shadow-card)]">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground">
              <ImageIcon className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold">No scans yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">Run your first AI scan to see results here.</p>
            <Link to="/detect" className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)]">Start a scan</Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <div key={it.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
                <img src={it.imageDataUrl} alt={it.diseaseName} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{it.diseaseName}</h3>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{it.confidence}%</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(it.date).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}