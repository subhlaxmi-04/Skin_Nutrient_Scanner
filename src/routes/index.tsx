import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, Brain, ShieldCheck, Stethoscope, Sparkles, ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import heroImg from "@/assets/hero-skin.jpg";
import { diseases } from "@/lib/diseases";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skin Nutrients Scanner — AI Skin Disease Identifier for Students" },
      { name: "description", content: "Upload a skin photo and get an instant AI-powered preliminary analysis, with disease info, precautions and doctor guidance." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[image:var(--gradient-soft)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" /> AI-powered learning tool
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                Identify skin conditions in <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">seconds</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                A modern educational platform for biology and medical students. Upload a clear skin image and explore predictions, symptoms, remedies and when to consult a doctor.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/detect"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.03]"
                >
                  <Upload className="h-4 w-4" /> Upload skin image
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent"
                >
                  Explore diseases <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-muted-foreground">
                <div><div className="text-xl font-bold text-foreground">6+</div>Conditions</div>
                <div><div className="text-xl font-bold text-foreground">~95%</div>Demo accuracy</div>
                <div><div className="text-xl font-bold text-foreground">2s</div>Instant scan</div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-[image:var(--gradient-hero)] opacity-20 blur-2xl" />
              <img src={heroImg} alt="AI dermatology illustration" width={1536} height={1024} className="relative rounded-3xl shadow-[var(--shadow-soft)]" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold tracking-tight">How it works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Three simple steps to learn about a skin condition.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Upload, title: "Upload image", text: "Take or upload a clear, well-lit photo of the affected skin area." },
              { icon: Brain, title: "AI analysis", text: "Our model studies the image and proposes the most likely condition with confidence." },
              { icon: ShieldCheck, title: "Learn & act", text: "Read symptoms, precautions, remedies and when to see a doctor." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-hero)] text-primary-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Conditions preview */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Common conditions covered</h2>
            <Link to="/about" className="text-sm font-medium text-primary hover:underline">View all →</Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {diseases.slice(0, 6).map((d) => (
              <div key={d.id} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{d.name}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${d.severity === "Serious" ? "bg-destructive/10 text-destructive" : d.severity === "Moderate" ? "bg-primary/10 text-primary" : "bg-secondary/40 text-secondary-foreground"}`}>{d.severity}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{d.shortDescription}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20">
          <div className="overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-primary-foreground shadow-[var(--shadow-soft)] md:p-14">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <Stethoscope className="mb-3 h-8 w-8 opacity-90" />
                <h2 className="text-2xl font-bold md:text-3xl">Always consult a real dermatologist</h2>
                <p className="mt-2 max-w-xl text-primary-foreground/80">Skin Nutrients Scanner is an educational aid — not a medical diagnosis. For real concerns, book a consultation.</p>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary hover:bg-background/90">
                Find a doctor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
