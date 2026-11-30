// Content is always visible. The old version started every card at opacity 0 and
// waited for a scroll observer to fade it in; when that never fired, whole pages
// (like /projects) looked empty. Now a short CSS entrance plays on load, and if
// it doesn't run for any reason the content is simply there.

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`reveal ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
