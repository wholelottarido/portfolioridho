import { ArrowRight } from "lucide-react";

type ArchitectureFlowProps = {
  steps: string[];
};

export function ArchitectureFlow({ steps }: ArchitectureFlowProps) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">System Architecture</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">Flow overview</h3>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              {step}
            </div>
            {index < steps.length - 1 ? <ArrowRight className="hidden text-slate-500 lg:block" size={18} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
