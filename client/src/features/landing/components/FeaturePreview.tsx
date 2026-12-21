export type FeaturePreviewType =
  | 'lineage'
  | 'memories'
  | 'archive'
  | 'connections'

interface FeaturePreviewProps {
  type: FeaturePreviewType
}

export function FeaturePreview({ type }: FeaturePreviewProps) {
  if (type === 'lineage') {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase text-muted-foreground">
          <span>Focus: Vikram Deshmukh</span>
          <span className="text-primary">4 generations</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center gap-2 rounded-md border border-border bg-card px-1.5 py-3 text-center">
            <small className="text-[9px] uppercase text-muted-foreground">Father</small>
            <span className="text-[11px] font-medium text-foreground">Raghavan D.</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-md border border-primary bg-accent px-1.5 py-3 text-center">
            <small className="text-[9px] uppercase text-primary">Center</small>
            <span className="text-[11px] font-medium text-foreground">Vikram D.</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-md border border-chart-2/60 bg-card px-1.5 py-3 text-center">
            <small className="text-[9px] uppercase text-muted-foreground">Spouse</small>
            <span className="text-[11px] font-medium text-foreground">Meera D.</span>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'memories') {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-4">
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-full border border-primary bg-background font-display text-base text-primary">
            RD
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <strong className="text-xs font-medium text-foreground">
              Raghavan Deshmukh
            </strong>
            <small className="text-[9px] text-muted-foreground">1936–2018 · Pune</small>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span>1965 · Pune Household Portrait</span>
          <em className="shrink-0 font-mono text-[9px] not-italic uppercase text-chart-2">
            Archive
          </em>
        </div>
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span>2016 · Oral History: Satara Years</span>
          <em className="shrink-0 font-mono text-[9px] not-italic uppercase text-primary">
            Audio
          </em>
        </div>
      </div>
    )
  }

  if (type === 'archive') {
    return (
      <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted/40 p-4">
        <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card p-3 text-[11px] text-muted-foreground">
          <span>Satara Municipal Registry (1936)</span>
          <em className="shrink-0 font-mono text-[9px] not-italic uppercase text-chart-2">
            Verified
          </em>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card p-3 text-[11px] text-muted-foreground">
          <span>Gudi Padwa Oral Chronicle</span>
          <em className="shrink-0 font-mono text-[9px] not-italic uppercase text-primary">
            Tradition
          </em>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-md border border-dashed border-destructive/60 bg-card p-3 text-[11px] text-muted-foreground">
          <span>1962 Pune School Record</span>
          <em className="shrink-0 font-mono text-[9px] not-italic uppercase text-destructive">
            Review
          </em>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase text-muted-foreground">
        <span className="text-primary">Aarav Deshmukh → Devika Rao</span>
        <span>5 hops · +1 gen</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
        {['Aarav', 'Vikram', 'Raghavan', 'Vasudha Rao', 'Devika Rao'].map(
          (name, index) => (
            <span key={name} className="inline-flex items-center gap-2">
              {index > 0 && <b aria-hidden="true">→</b>}
              <i
                className={`rounded-md border px-2 py-1.5 not-italic ${
                  index === 0
                    ? 'border-primary bg-accent text-foreground'
                    : 'border-border bg-card text-foreground'
                }`}
              >
                {name}
              </i>
            </span>
          ),
        )}
      </div>

      <small className="text-[10px] text-muted-foreground">
        First Cousin Once Removed · Common ancestors: Govind &amp; Tara Deshmukh
      </small>
    </div>
  )
}
