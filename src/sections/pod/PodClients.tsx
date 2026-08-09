import { PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { CLIENTS } from "../../data/content";
import { HAIRLINE, POD } from "../../lib/podTheme";

function ClientCard({
  name,
  industry,
  relationship,
}: {
  name: string;
  industry: string;
  relationship: string;
}) {
  return (
    <div className="group relative w-60 shrink-0">
      <div
        className="flex h-28 items-center justify-center rounded-2xl px-6 text-center"
        style={{ background: "rgba(54, 95, 154, 0.14)", border: `1px solid ${HAIRLINE}` }}
      >
        <span
          className="font-semibold"
          style={{ color: POD.fg, fontFamily: "var(--font-heading)", fontSize: "0.9rem" }}
        >
          {name}
        </span>
      </div>
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-2xl px-4 text-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: POD.blue, border: `1px solid ${POD.sky}` }}
      >
        <p className="text-sm font-bold text-white">{name}</p>
        <p className="mt-1 text-xs text-white/75">{industry}</p>
        <p className="mt-1 text-xs" style={{ color: POD.gold }}>
          {relationship}
        </p>
      </div>
    </div>
  );
}

export function PodClients() {
  return (
    <PodSection id="clients">
      <PodSectionHeader
        eyebrow="Clients & partners"
        title="Trusted by enterprises worldwide"
        body="Hover any card to see the relationship behind it."
        align="center"
      />

      <div className="relative mt-12 overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-0 z-10 h-full w-16 sm:w-24"
          style={{ background: `linear-gradient(90deg, ${POD.bg}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 z-10 h-full w-16 sm:w-24"
          style={{ background: `linear-gradient(270deg, ${POD.bg}, transparent)` }}
        />
        <div className="pod-rail flex w-max gap-5">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-5" aria-hidden={copy === 1 || undefined}>
              {CLIENTS.map((client) => (
                <ClientCard key={`${copy}-${client.name}`} {...client} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </PodSection>
  );
}
