// Shared animated "terminal" heading used across pages. Keep titles short:
// the reveal animation uses white-space: nowrap.
export default function PageHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <h1 className="relative text-5xl sm:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto tracking-tight leading-tight">
        <span className="absolute inset-0 blur-3xl bg-[#00BFFF]/5 animate-pulse -z-10" aria-hidden="true"></span>
        <span className="flex items-center justify-center">
          <span className="relative inline-block">
            <span className="terminal-text-container">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] via-[#F0EEE9] to-[#00BFFF] bg-[length:200%_auto] animate-shimmer">
                {title}
              </span>
            </span>
            <span className="terminal-cursor" aria-hidden="true"></span>
          </span>
        </span>
      </h1>
      {subtitle && (
        <p className="text-lg sm:text-xl text-[#F0EEE9]/70 max-w-2xl mx-auto font-mono mt-4">{subtitle}</p>
      )}
    </div>
  );
}
