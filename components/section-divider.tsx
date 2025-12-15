export default function SectionDivider() {
  return (
    <div className="relative h-px w-full">
      {/* Gradient line */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      {/* Center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-cyan-500/5 blur-3xl" />

      {/* Dots decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-2">
        <div className="w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-pulse" style={{ animationDuration: "2s" }} />
        <div className="w-1.5 h-1.5 bg-orange-400/60 rounded-full animate-pulse" style={{ animationDuration: "2s", animationDelay: "0.5s" }} />
        <div className="w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-pulse" style={{ animationDuration: "2s", animationDelay: "1s" }} />
      </div>
    </div>
  )
}
