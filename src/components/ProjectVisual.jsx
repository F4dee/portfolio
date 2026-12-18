export default function ProjectVisual({ projectId }) {
  if (projectId === 'hudyat') {
    return (
      <div className="editorial-grid-bg relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-hairline bg-surface-subtle p-5 sm:h-64">
        <div className="w-full max-w-[340px]">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            <span>DIJKSTRA ROUTING GRAPH</span>
            <span className="rounded-sm bg-accent-soft px-1.5 py-0.5 text-accent">CIT-U · SAFE ZONE</span>
          </div>
          <svg
            viewBox="0 0 320 150"
            className="h-auto w-full"
            role="img"
            aria-label="Hudyat Dijkstra evacuation routing schematic"
          >
            {/* Inactive campus paths */}
            <g stroke="currentColor" className="text-hairline" strokeWidth="1.5" strokeDasharray="3 3" fill="none">
              <line x1="36" y1="112" x2="112" y2="42" />
              <line x1="112" y1="42" x2="210" y2="38" />
              <line x1="210" y1="38" x2="284" y2="62" />
              <line x1="112" y1="42" x2="178" y2="114" />
              <line x1="178" y1="114" x2="284" y2="62" />
            </g>

            {/* Active shortest evacuation route */}
            <polyline
              points="36,112 112,96 196,74 284,62"
              fill="none"
              className="stroke-accent"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Nodes */}
            <circle cx="112" cy="42" r="5" className="fill-surface stroke-ink-muted" strokeWidth="1.5" />
            <circle cx="210" cy="38" r="5" className="fill-surface stroke-ink-muted" strokeWidth="1.5" />
            <circle cx="178" cy="114" r="5" className="fill-surface stroke-ink-muted" strokeWidth="1.5" />

            {/* Active Path Nodes */}
            <circle cx="36" cy="112" r="7" className="fill-surface stroke-accent" strokeWidth="2.2" />
            <circle cx="112" cy="96" r="5.5" className="fill-accent" />
            <circle cx="196" cy="74" r="5.5" className="fill-accent" />
            <circle cx="284" cy="62" r="9" className="fill-accent-soft stroke-accent" strokeWidth="2" />
            <circle cx="284" cy="62" r="3.5" className="fill-accent" />

            {/* Labels */}
            <text x="20" y="136" className="fill-ink-muted font-mono text-[9px]">BLDG A</text>
            <text x="98" y="116" className="fill-ink-muted font-mono text-[9px]">GATE 02</text>
            <text x="180" y="61" className="fill-ink-muted font-mono text-[9px]">PATH 42m</text>
            <text x="252" y="88" className="fill-accent font-mono text-[9px] font-medium">EXIT</text>
          </svg>
          <div className="mt-2 flex items-center justify-between border-t border-hairline/80 pt-2.5 font-mono text-[10px] text-ink-muted">
            <span>QR CHECK-IN · DRILL REPORTS</span>
            <span>CI: PASSING</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'borrowing') {
    return (
      <div className="editorial-grid-bg relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-hairline bg-surface-subtle p-5 sm:h-64">
        <div className="w-full max-w-[340px]">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            <span>VERTICAL SLICE ARCHITECTURE</span>
            <span className="rounded-sm bg-accent-soft px-1.5 py-0.5 text-accent">3 CLIENTS</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'REACT WEB', sub: 'Admin & Cart' },
              { label: 'SPRING API', sub: 'Rate Limited', accent: true },
              { label: 'ANDROID', sub: 'Retrofit UI' },
            ].map((col) => (
              <div
                key={col.label}
                className={`border p-2.5 ${
                  col.accent
                    ? 'border-accent/60 bg-accent-soft/60'
                    : 'border-hairline bg-surface'
                }`}
              >
                <p
                  className={`font-mono text-[9px] font-medium tracking-wider ${
                    col.accent ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {col.label}
                </p>
                <p className="mt-1 text-[10px] text-ink-muted">{col.sub}</p>
                <div className="mt-2.5 space-y-1">
                  <div className="h-1 w-full bg-hairline" />
                  <div className={`h-1 w-3/4 ${col.accent ? 'bg-accent/50' : 'bg-hairline/70'}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border border-hairline bg-surface px-3 py-2 font-mono text-[10px]">
            <span className="text-ink-muted">SLICES: AUTH · CART · TICKETS</span>
            <span className="text-accent">MySQL</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'lfdesk') {
    return (
      <div className="editorial-grid-bg relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-hairline bg-surface-subtle p-5 sm:h-64">
        <div className="w-full max-w-[340px] border border-hairline bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between border-b border-hairline pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
                LF DESK PORTAL
              </span>
            </div>
            <span className="font-mono text-[9px] text-ink-muted">THYMELEAF → REACT SPA</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { name: 'Enrollment', tag: 'Schedule' },
              { name: 'Documents', tag: 'Requests' },
              { name: 'Career', tag: 'Guidance' },
              { name: 'Wellness', tag: 'Support', active: true },
            ].map((item) => (
              <div
                key={item.name}
                className={`border px-2.5 py-2 ${
                  item.active
                    ? 'border-accent/50 bg-accent-soft/50'
                    : 'border-hairline bg-surface-subtle/60'
                }`}
              >
                <p className="text-[11px] font-medium text-ink">{item.name}</p>
                <p
                  className={`font-mono text-[9px] uppercase tracking-wider ${
                    item.active ? 'text-accent' : 'text-ink-muted'
                  }`}
                >
                  {item.tag}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] text-ink-muted">
            <span>SPRING BOOT REST API</span>
            <span>API AUTH</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="editorial-grid-bg relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-hairline bg-surface-subtle p-5 sm:h-64">
      <div className="w-full max-w-[340px]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          <span>DUAL-PORTAL WORKFLOW</span>
          <span className="rounded-sm bg-accent-soft px-1.5 py-0.5 text-accent">24H REMINDER</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between border border-hairline bg-surface px-3 py-2.5">
            <div>
              <p className="text-xs font-medium text-ink">Pet Owner Portal</p>
              <p className="font-mono text-[9px] text-ink-muted">BOOK · EDIT · REVIEWS</p>
            </div>
            <span className="font-mono text-[10px] text-accent">01</span>
          </div>

          <div className="flex items-center justify-center">
            <div className="h-3 w-px bg-accent/60" />
          </div>

          <div className="flex items-center justify-between border border-hairline bg-surface px-3 py-2.5">
            <div>
              <p className="text-xs font-medium text-ink">Vet Clinic Portal</p>
              <p className="font-mono text-[9px] text-ink-muted">MANAGE · NOTIFY · EMAIL CRON</p>
            </div>
            <span className="font-mono text-[10px] text-accent">02</span>
          </div>
        </div>
      </div>
    </div>
  );
}
