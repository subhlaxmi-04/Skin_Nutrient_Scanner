import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, Loader2, ImagePlus, AlertTriangle, ShieldCheck, Stethoscope, Sparkles, RotateCcw } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { predictDisease, type Disease } from "@/lib/diseases";
import { saveHistory } from "@/lib/history";

export const Route = createFileRoute("/detect")({
  head: () => ({
    meta: [
      { title: "Detect Skin Disease — Skin Nutrients Scanner" },
      { name: "description", content: "Upload a skin image and get an instant AI-powered preliminary skin disease prediction." },
    ],
  }),
  component: DetectPage,
});

type Result = { disease: Disease; confidence: number; imageDataUrl: string };

function DetectPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const onFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const analyze = () => {
    if (!preview) return;
    setLoading(true);
    setTimeout(() => {
      const { disease, confidence } = predictDisease(preview.slice(-200));
      const r = { disease, confidence, imageDataUrl: preview };
      setResult(r);
      saveHistory({
        id: crypto.randomUUID(),
        diseaseId: disease.id,
        diseaseName: disease.name,
        confidence,
        imageDataUrl: preview,
        date: new Date().toISOString(),
      });
      setLoading(false);
    }, 1600);
  };

  const reset = () => {
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <header className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> AI scan
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Detect a skin condition</h1>
          <p className="mt-2 text-muted-foreground">Upload a clear, close-up photo of the affected area.</p>
        </header>

        {!result && (
          <div className="rounded-3xl border border-dashed border-primary/40 bg-card p-8 shadow-[var(--shadow-card)]">
            <div
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer.files?.[0];
                if (f) onFile(f);
              }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl bg-[image:var(--gradient-soft)] p-10 text-center transition-colors hover:bg-accent/30"
            >
              {preview ? (
                <img src={preview} alt="Uploaded preview" className="max-h-72 rounded-xl object-contain shadow-[var(--shadow-card)]" />
              ) : (
                <>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-soft)]">
                    <ImagePlus className="h-7 w-7" />
                  </div>
                  <p className="text-base font-medium">Drag & drop or click to upload</p>
                  <p className="mt-1 text-sm text-muted-foreground">JPG, PNG up to 10 MB</p>
                </>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
              />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium hover:bg-accent"
              >
                <Upload className="h-4 w-4" /> Choose image
              </button>
              <button
                disabled={!preview || loading}
                onClick={analyze}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.03] disabled:opacity-50"
              >
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing…</> : <><Sparkles className="h-4 w-4" /> Analyze with AI</>}
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Note: results are educational and use a placeholder AI model — not a medical diagnosis.
            </p>
          </div>
        )}

        {result && <ResultView result={result} onReset={reset} />}
      </main>
      <SiteFooter />
    </div>
  );
}

function ResultView({ result, onReset }: { result: Result; onReset: () => void }) {
  const { disease, confidence, imageDataUrl } = result;
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <img src={imageDataUrl} alt="Analyzed skin" className="aspect-square w-full rounded-2xl object-cover shadow-[var(--shadow-card)]" />
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Prediction</span>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${disease.severity === "Serious" ? "bg-destructive/10 text-destructive" : disease.severity === "Moderate" ? "bg-primary/10 text-primary" : "bg-secondary/40 text-secondary-foreground"}`}>
              {disease.severity}
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">{disease.name}</h2>
          <p className="mt-2 text-muted-foreground">{disease.description}</p>
          <div className="mt-5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Confidence</span><span>{confidence}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-[image:var(--gradient-hero)]" style={{ width: `${confidence}%` }} />
            </div>
          </div>
          <button onClick={onReset} className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
            <RotateCcw className="h-4 w-4" /> Scan another image
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <InfoCard icon={AlertTriangle} title="Symptoms" tone="warning" items={disease.symptoms} />
        <InfoCard icon={ShieldCheck} title="Precautions" tone="primary" items={disease.precautions} />
        <InfoCard icon={Sparkles} title="Remedies" tone="accent" items={disease.remedies} />
      </div>

      <div className="rounded-2xl bg-[image:var(--gradient-hero)] p-6 text-primary-foreground shadow-[var(--shadow-soft)]">
        <div className="flex items-start gap-4">
          <Stethoscope className="h-7 w-7 shrink-0 opacity-90" />
          <div>
            <h3 className="text-lg font-semibold">Doctor consultation</h3>
            <p className="mt-1 text-primary-foreground/85">{disease.seeDoctor}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon, title, items, tone,
}: { icon: React.ComponentType<{ className?: string }>; title: string; items: string[]; tone: "warning" | "primary" | "accent" }) {
  const toneClasses =
    tone === "warning" ? "bg-destructive/10 text-destructive"
    : tone === "primary" ? "bg-primary/10 text-primary"
    : "bg-secondary/40 text-secondary-foreground";
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses}`}>
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((s) => (
          <li key={s} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{s}</li>
        ))}
      </ul>
    </div>
  );
}