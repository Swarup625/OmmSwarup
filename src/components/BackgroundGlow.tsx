export default function BackgroundGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Precision coordinate grid */}
      <div className="bg-lab-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_60%,transparent_100%)]" />

      {/* Subtle telemetry horizon glows */}
      <div className="absolute -top-48 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      <div className="absolute -bottom-48 right-[-120px] h-[420px] w-[520px] rounded-full bg-emerald-500/[0.04] blur-[120px]" />
      <div className="absolute top-1/2 -left-48 h-[360px] w-[420px] rounded-full bg-sky-500/[0.04] blur-[120px]" />
    </div>
  );
}
