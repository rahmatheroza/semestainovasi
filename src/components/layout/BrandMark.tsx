export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 45} 16 16)`}
          d="M16 1.6c2.6 1.9 3.6 4.4 2.6 7.2-.6 1.6-1.6 2.4-2.6 2.8-1-.4-2-1.2-2.6-2.8-1-2.8 0-5.3 2.6-7.2z"
          fill="currentColor"
          opacity={i % 2 ? 0.55 : 1}
        />
      ))}
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}
