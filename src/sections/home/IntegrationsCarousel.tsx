import { INTEGRATION_ITEMS } from "../../data/integrationItems";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const LOGO_HOLDER_CLASS =
  "flex shrink-0 items-center justify-center rounded-lg border border-gray-200/90 bg-gray-50/95 dark:border-gray-500/35 dark:bg-white/[0.92]";

function IntegrationLogo({ name, logo }: { name: string; logo: string }) {
  return (
    <span
      className={`${LOGO_HOLDER_CLASS} h-10 w-10`}
      aria-hidden="true"
    >
      <img
        src={logo}
        alt=""
        className="h-8 w-8 max-h-8 max-w-8 object-contain"
        loading="lazy"
        decoding="async"
      />
      <span className="sr-only">{name}</span>
    </span>
  );
}

function IntegrationChip({ name, logo }: { name: string; logo: string }) {
  return (
    <span
      className="inline-flex h-16 shrink-0 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-5 text-base text-secondary dark:border-gray-600 dark:bg-gray-900/50 dark:text-gray-100 md:h-[72px] md:gap-4 md:px-6 md:text-[17px]"
    >
      <IntegrationLogo name={name} logo={logo} />
      <span className="whitespace-nowrap font-medium leading-none">{name}</span>
    </span>
  );
}

function MarqueeTrack({
  items,
  ariaHidden = false,
}: {
  items: ReadonlyArray<{ name: string; logo: string }>;
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-3 md:gap-4"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item) => (
        <IntegrationChip key={`${ariaHidden ? "dup-" : ""}${item.name}`} {...item} />
      ))}
    </div>
  );
}

export function IntegrationsCarousel() {
  const reducedMotion = useReducedMotion();
  const items = [...INTEGRATION_ITEMS];

  if (reducedMotion) {
    return (
      <div className="integrations-carousel-static w-full min-w-0 py-2">
        <div className="flex flex-wrap gap-3 md:gap-4">
          {items.map((item) => (
            <IntegrationChip key={item.name} {...item} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="integrations-carousel relative min-w-0 flex-1 py-3 md:py-4"
      role="region"
      aria-label="Integration partners"
    >
      <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-10 bg-gradient-to-r from-white to-transparent dark:from-gray-800" />
      <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-10 bg-gradient-to-l from-white to-transparent dark:from-gray-800" />
      <div className="overflow-hidden">
        <div className="integrations-marquee-track flex w-max items-center gap-3 md:gap-4">
          <MarqueeTrack items={items} />
          <MarqueeTrack items={items} ariaHidden />
        </div>
      </div>
    </div>
  );
}
