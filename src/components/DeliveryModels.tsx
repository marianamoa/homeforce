import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Pt = [number, number]

function Associate({ at: [cx, cy] }: { at: Pt }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="15" fill="#007DFF" opacity=".12" />
      <circle cx={cx} cy={cy} r="7.5" fill="#007DFF" />
    </>
  )
}

function Center({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect x={x} y={y} width="80" height="80" rx="20" fill="#002551" />
      {[[26, 26], [26, 54], [54, 26], [54, 54]].map(([dx, dy]) => (
        <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r="6" fill="#fff" />
      ))}
    </>
  )
}

const Lines = ({ d }: { d: string[] }) => (
  <g fill="none" stroke="#B9C6D8" strokeWidth="1.5" strokeLinecap="round">
    {d.map((p) => <path key={p} d={p} />)}
  </g>
)

const hybridPts: Pt[] = [[246, 44], [312, 84], [340, 130], [312, 176], [246, 216]]
const meshPts: Pt[] = [[60, 62], [150, 40], [244, 70], [340, 48], [104, 136], [200, 132], [296, 146], [372, 124], [66, 212], [164, 220], [262, 214], [348, 208]]
const meshEdges = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [4, 5], [5, 2], [5, 6], [6, 7], [3, 7], [4, 8], [4, 9], [5, 9], [9, 10], [6, 10], [10, 11], [7, 11], [2, 6]]
const hubPts: Pt[] = [[366, 130], [320, 200], [210, 230], [100, 200], [54, 130], [100, 60], [210, 30], [320, 60]]

const models = [
  {
    id: "hybrid",
    name: "Hybrid CX",
    body: "Combine remote associates with physical centers to support collaboration, training, and operational flexibility.",
    label: "One physical center linked to remote associates",
    legend: ["Physical center", "Remote associate"],
    art: (
      <>
        <Lines d={hybridPts.map(([x, y]) => `M136 130C204 130 180 ${y} ${x} ${y}`)} />
        <Center x={56} y={90} />
        {hybridPts.map((p) => <Associate key={p.join()} at={p} />)}
      </>
    ),
  },
  {
    id: "remote",
    name: "Fully HomeForce",
    body: "Build a distributed workforce that enables rapid scaling, cost efficiency, and access to global talent.",
    label: "A distributed workforce: every associate is remote",
    legend: ["Remote associate"],
    art: (
      <>
        <Lines d={meshEdges.map(([a, b]) => `M${meshPts[a].join(" ")}L${meshPts[b].join(" ")}`)} />
        {meshPts.map((p) => <Associate key={p.join()} at={p} />)}
      </>
    ),
  },
  {
    id: "hub",
    name: "Hub and Spoke CX",
    body: "Use central hubs supported by remote teams to balance collaboration, resilience, and operational reach.",
    label: "A central hub supported by remote teams",
    legend: ["Central hub", "Remote associate"],
    art: (
      <>
        <ellipse cx="210" cy="130" rx="156" ry="100" fill="none" stroke="#E1E8F0" strokeWidth="1.5" />
        <Lines d={hubPts.map(([x, y]) => `M210 130L${x} ${y}`)} />
        <Center x={170} y={90} />
        {hubPts.map((p) => <Associate key={p.join()} at={p} />)}
      </>
    ),
  },
]

export default function DeliveryModels() {
  return (
    <Tabs
      defaultValue="hybrid"
      orientation="vertical"
      className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12"
    >
      <TabsList
        variant="line"
        aria-label="Choose a delivery model"
        className="h-auto! w-full flex-col items-stretch gap-0 rounded-none border-b border-line-2 p-0 md:w-auto md:flex-[1_1_240px]"
      >
        {models.map((m) => (
          <TabsTrigger
            key={m.id}
            value={m.id}
            className="h-auto! min-h-15 justify-between! rounded-none! border-0! border-t! border-line-2! px-1 py-3.5 text-left font-display text-xl font-semibold whitespace-normal text-ink-4 shadow-none! transition-colors duration-500 after:hidden hover:text-navy focus-visible:ring-ring data-[state=active]:text-navy sm:min-h-17 sm:text-[22px]"
          >
            <span>{m.name}</span>
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full bg-transparent transition-colors duration-500 in-data-[state=active]:bg-blue"
            />
          </TabsTrigger>
        ))}
      </TabsList>

      {models.map((m) => (
        <TabsContent
          key={m.id}
          value={m.id}
          className="min-w-0 md:flex-[2.6_1_560px]"
        >
          <div className="flex flex-wrap items-center gap-x-12 gap-y-7 rounded-3xl bg-white px-5 py-7 sm:px-10 sm:py-9">
            <figure className="m-0 flex max-w-[520px] min-w-0 flex-[1.2_1_300px] flex-col gap-3">
              <svg role="img" aria-label={m.label} viewBox="0 0 420 260" className="block h-auto w-full">
                {m.art}
              </svg>
              <figcaption className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[13px] font-medium text-ink-3">
                {m.legend.map((l) => (
                  <span key={l} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={l === "Remote associate" ? "size-3 rounded-full bg-blue" : "size-3 rounded-[4px] bg-navy"}
                    />
                    {l}
                  </span>
                ))}
              </figcaption>
            </figure>
            <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-4">
              <h3 className="m-0 font-display text-[28px] leading-[1.05] font-bold tracking-[-0.02em] sm:text-[32px]">{m.name}</h3>
              <p className="m-0 text-lg text-ink-2 sm:text-[19px]">{m.body}</p>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
