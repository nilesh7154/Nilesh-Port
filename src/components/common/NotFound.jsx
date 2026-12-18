import { LuArrowLeft, LuTerminal } from "react-icons/lu";

export default function NotFound({ onGoHome }) {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 bg-arch-grid"
      style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
    >
      <div
        className="max-w-lg w-full rounded-2xl border p-8 text-center shadow-2xl"
        style={{
          backgroundColor: "var(--card-glass)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div
          className="w-12 h-12 rounded-xl mx-auto mb-5 flex items-center justify-center"
          style={{
            backgroundColor: "var(--bg-elevated)",
            color: "var(--accent-primary)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <LuTerminal className="text-2xl" />
        </div>
        <p className="font-mono-code text-sm mb-2" style={{ color: "var(--accent-highlight)" }}>
          404 · ROUTE NOT FOUND
        </p>
        <h1 className="font-heading text-3xl font-bold mb-3">Page Not Found</h1>
        <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          The path you visited doesn&apos;t exist on this portfolio. Return to the main page to
          explore projects, skills, experience, and contact options.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 cursor-pointer transition hover:opacity-90"
          style={{
            background: "linear-gradient(120deg, var(--accent-primary), var(--accent-highlight))",
          }}
        >
          <LuArrowLeft />
          Back to Portfolio
        </button>
      </div>
    </main>
  );
}
