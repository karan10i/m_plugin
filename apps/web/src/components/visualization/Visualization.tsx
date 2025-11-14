'use client';

export function Visualization() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {/* Waveform */}
      <div className="rounded border bg-background p-3">
        <h3 className="mb-2 text-xs font-medium text-muted-foreground">Waveform</h3>
        <div className="h-24 rounded bg-muted/50">
          <svg className="h-full w-full" viewBox="0 0 400 100">
            <path
              d="M 0 50 Q 50 30, 100 50 T 200 50 T 300 50 T 400 50"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              className="text-primary"
            />
          </svg>
        </div>
      </div>

      {/* Spectrum Analyzer */}
      <div className="rounded border bg-background p-3">
        <h3 className="mb-2 text-xs font-medium text-muted-foreground">Spectrum</h3>
        <div className="h-24 rounded bg-muted/50">
          <svg className="h-full w-full" viewBox="0 0 400 100">
            {Array.from({ length: 40 }).map((_, i) => (
              <rect
                key={i}
                x={i * 10}
                y={100 - Math.random() * 80}
                width="8"
                height={Math.random() * 80}
                fill="currentColor"
                className="text-primary"
                opacity={0.7}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
