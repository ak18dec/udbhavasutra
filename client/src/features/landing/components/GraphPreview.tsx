const graphPeople = [
  { x: 34, y: 68, width: 114, role: 'PATERNAL AUNT', name: 'Vasudha Rao', kind: 'extended' },
  { x: 530, y: 58, width: 116, role: 'FATHER-IN-LAW', name: 'Narayan K.', kind: 'extended' },
  { x: 530, y: 206, width: 116, role: 'MOTHER-IN-LAW', name: 'Lakshmi K.', kind: 'extended' },
  { x: 34, y: 200, width: 118, role: 'DAUGHTER-IN-LAW', name: 'Kavya Nair', kind: 'extended' },
  { x: 184, y: 44, width: 120, role: 'FATHER', name: 'Raghavan D.', kind: 'direct' },
  { x: 376, y: 44, width: 120, role: 'MOTHER', name: 'Savitri D.', kind: 'direct' },
  { x: 444, y: 131, width: 122, role: 'SPOUSE', name: 'Meera Deshmukh', kind: 'spouse' },
  { x: 190, y: 218, width: 128, role: 'SON', name: 'Aarav Deshmukh', kind: 'child' },
  { x: 362, y: 218, width: 132, role: 'DAUGHTER', name: 'Ananya Deshmukh', kind: 'child' },
]

const eyebrow =
  'font-sans text-[10px] font-medium uppercase tracking-[0.18em] leading-relaxed text-primary'

export function GraphPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background-secondary shadow-sm">
      <div className="flex min-h-12 flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-border bg-muted/50 px-4 py-3 sm:px-5">
        <span className={eyebrow}>Focus: Vikram Deshmukh</span>
        <span className="font-mono text-[10px] text-muted-foreground">
          · Double-click any node to re-center
        </span>

        <div
          className="ml-auto hidden items-center gap-4 font-mono text-[10px] text-muted-foreground sm:flex"
          aria-label="Relationship types"
        >
          <span className="inline-flex items-center gap-1.5">
            <i className="size-1.5 rounded-full bg-primary" />
            Direct tie
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="size-1.5 rounded-full bg-chart-2" />
            Marital
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="size-1.5 rounded-full bg-muted-foreground" />
            Extended
          </span>
        </div>
      </div>

      <div className="grid items-center gap-4 bg-muted/30 p-3 sm:gap-6 sm:p-6 lg:grid-cols-[minmax(0,2fr)_minmax(240px,0.9fr)]">
        <div className="min-w-0 rounded-lg border border-border bg-background p-1.5 sm:p-3">
          <svg
            viewBox="0 0 680 300"
            role="img"
            aria-label="Family relationship graph centered on Vikram Deshmukh"
            className="block h-auto w-full"
          >
            <circle
              cx="340"
              cy="150"
              r="96"
              fill="none"
              stroke="var(--muted-foreground)"
              strokeOpacity=".22"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="340"
              cy="150"
              r="144"
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />

            {/* <g fill="none" strokeWidth="1.5">
              <line x1="340" y1="150" x2="244" y2="64" className="stroke-primary" />
              <line x1="340" y1="150" x2="436" y2="64" className="stroke-primary" />
              <line x1="340" y1="150" x2="494" y2="150" className="stroke-chart-2" strokeDasharray="4 4" />
              <line x1="340" y1="150" x2="254" y2="236" className="stroke-destructive" />
              <line x1="340" y1="150" x2="426" y2="236" className="stroke-destructive" />
              <line x1="244" y1="64" x2="110" y2="86" className="stroke-muted-foreground" strokeDasharray="3 4" strokeOpacity=".7" />
              <line x1="494" y1="150" x2="586" y2="76" className="stroke-muted-foreground" strokeDasharray="3 4" strokeOpacity=".7" />
              <line x1="494" y1="150" x2="586" y2="224" className="stroke-muted-foreground" strokeDasharray="3 4" strokeOpacity=".7" />
              <line x1="254" y1="236" x2="114" y2="218" className="stroke-chart-2" strokeDasharray="4 4" />
            </g> */}

            <g fill="none" strokeWidth="1.5" strokeLinecap="round">
            {/* Parents → focus: terminate at the top edge */}
            <line
                x1="244" y1="82"
                x2="300" y2="126"
                className="stroke-primary"
            />
            <line
                x1="436" y1="82"
                x2="380" y2="126"
                className="stroke-primary"
            />

            {/* Focus → spouse: connect card edges horizontally */}
            <line
                x1="420" y1="150"
                x2="444" y2="150"
                className="stroke-chart-2"
                strokeDasharray="4 4"
            />

            {/* Focus → children: start at the bottom edge */}
            <line
                x1="300" y1="174"
                x2="254" y2="218"
                className="stroke-destructive"
            />
            <line
                x1="380" y1="174"
                x2="428" y2="218"
                className="stroke-destructive"
            />

            {/* Extended family connections */}
            <line
                x1="148" y1="86"
                x2="184" y2="63"
                className="stroke-muted-foreground"
                strokeDasharray="3 4"
                strokeOpacity=".7"
            />
            <line
                x1="566" y1="140"
                x2="588" y2="94"
                className="stroke-muted-foreground"
                strokeDasharray="3 4"
                strokeOpacity=".7"
            />
            <line
                x1="566" y1="160"
                x2="588" y2="206"
                className="stroke-muted-foreground"
                strokeDasharray="3 4"
                strokeOpacity=".7"
            />
            <line
                x1="152" y1="218"
                x2="190" y2="236"
                className="stroke-chart-2"
                strokeDasharray="4 4"
            />
            </g>


            {graphPeople.map((person) => {
              const isDirect = person.kind === 'direct'
              const isSpouse = person.kind === 'spouse'
              const isChild = person.kind === 'child'
              const height = person.kind === 'extended' ? 36 : 38

              return (
                <g key={person.role}>
                  <rect
                    x={person.x}
                    y={person.y}
                    width={person.width}
                    height={height}
                    rx="2"
                    fill={
                      isDirect || isSpouse || isChild
                        ? 'var(--card)'
                        : 'var(--background)'
                    }
                    stroke={
                      isDirect
                        ? 'var(--primary)'
                        : isSpouse
                          ? 'var(--chart-2)'
                          : isChild
                            ? 'var(--destructive)'
                            : 'var(--border)'
                    }
                    strokeOpacity={isDirect ? '.7' : '1'}
                  />
                  <text
                    x={person.x + person.width / 2}
                    y={person.y + 15}
                    textAnchor="middle"
                    fill={
                      isDirect
                        ? 'var(--primary)'
                        : isSpouse
                          ? 'var(--chart-2)'
                          : isChild
                            ? 'var(--destructive)'
                            : 'var(--muted-foreground)'
                    }
                    fontFamily="var(--font-mono)"
                    fontSize="7"
                  >
                    {person.role}
                  </text>
                  <text
                    x={person.x + person.width / 2}
                    y={person.y + 29}
                    textAnchor="middle"
                    fill="var(--foreground)"
                    fontFamily="var(--font-sans)"
                    fontSize="9"
                  >
                    {person.name}
                  </text>
                </g>
              )
            })}

            <g>
              <rect
                x="260"
                y="126"
                width="160"
                height="48"
                rx="2"
                fill="var(--accent)"
                stroke="var(--primary)"
                strokeWidth="1.6"
              />
              <text
                x="340"
                y="144"
                textAnchor="middle"
                fill="var(--primary)"
                fontFamily="var(--font-mono)"
                fontSize="7"
              >
                FOCUS · CENTER
              </text>
              <text
                x="340"
                y="161"
                textAnchor="middle"
                fill="var(--foreground)"
                fontFamily="var(--font-sans)"
                fontSize="10"
                fontWeight="600"
              >
                Vikram Deshmukh
              </text>
              <circle
                cx="418"
                cy="128"
                r="8"
                fill="var(--card)"
                stroke="var(--primary)"
              />
              <text
                x="418"
                y="132"
                textAnchor="middle"
                fill="var(--primary)"
                fontFamily="var(--font-sans)"
                fontSize="10"
              >
                +
              </text>
            </g>
          </svg>
        </div>

        <aside className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:gap-[18px] sm:p-5">
          <div className="flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-full border border-primary bg-muted text-lg font-medium text-primary">
              VD
            </div>
            <div className="min-w-0">
              <span className={eyebrow}>Focus Individual</span>
              <h3 className="mt-1 font-display text-xl font-medium leading-tight text-foreground sm:text-2xl">
                Vikram Deshmukh
              </h3>
            </div>
          </div>

          <p className="text-xs leading-[1.7] text-muted-foreground">
            Mechanical engineer &amp; primary custodian of Pune municipal and
            family records (1963–). Direct ties highlighted in the inner orbit.
          </p>

          <div className="flex justify-between gap-2 border-t border-border pt-3 font-mono text-[9px] uppercase text-chart-2">
            <span>5 direct ties</span>
            <span className="text-primary">4 extended visible</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
