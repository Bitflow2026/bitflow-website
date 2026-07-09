import { useMemo } from "react";

interface BinaryBgProps {
  density?: number;
  className?: string;
}

export default function BinaryBg({ density = 180, className = "" }: BinaryBgProps) {
  const digits = useMemo(() => {
    return Array.from({ length: density }, (_, i) => ({
      id: i,
      value: Math.random() > 0.5 ? "1" : "0",
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: Math.random() * 0.18 + 0.04,
      size: Math.floor(Math.random() * 7) + 9,
      duration: (Math.random() * 3 + 2).toFixed(1),
      delay: (Math.random() * 5).toFixed(1),
    }));
  }, [density]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      {digits.map((d) => (
        <span
          key={d.id}
          className="absolute font-mono text-white animate-pulse"
          style={{
            top: d.top,
            left: d.left,
            opacity: d.opacity,
            fontSize: `${d.size}px`,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        >
          {d.value}
        </span>
      ))}
    </div>
  );
}
