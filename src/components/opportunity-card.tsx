import { Icon } from "./icon";
import { formatPrice } from "@/lib/format";
import type { Opportunity } from "@/lib/types";

interface OpportunityCardProps {
  opportunity: Opportunity;
  onSelect: (opportunity: Opportunity) => void;
}

export function OpportunityCard({ opportunity, onSelect }: OpportunityCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(opportunity)}
      className="glass-card glass-card-hover rounded-xl p-4 flex flex-col md:flex-row items-center gap-6 group w-full text-left active:scale-[0.98] transition-transform"
    >
      <div
        className="w-full md:w-32 h-20 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${opportunity.imageFrom}, ${opportunity.imageTo})`,
        }}
      >
        <Icon name="flight" className="text-3xl text-white/40" />
      </div>
      <div className="flex-1 w-full text-center md:text-left">
        <h3 className="font-body-lg font-bold text-on-surface">{opportunity.title}</h3>
        <p className="text-sm text-on-surface-variant">
          {opportunity.airline} &bull; {opportunity.stops} &bull; {opportunity.cabinClass}
        </p>
      </div>
      <div className="flex flex-col items-center md:items-end w-full md:w-auto">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs line-through text-on-surface-variant">
            {formatPrice(opportunity.originalPrice, opportunity.currency)}
          </span>
          <span className="bg-tertiary text-on-tertiary px-2 py-0.5 rounded text-xs font-bold">
            -{opportunity.discountPct}%
          </span>
        </div>
        <p className="font-label-mono text-2xl text-secondary">
          {formatPrice(opportunity.currentPrice, opportunity.currency)}
        </p>
      </div>
      <span className="w-full md:w-auto bg-surface-container-high p-4 rounded-xl group-hover:bg-secondary group-hover:text-on-secondary transition-all flex items-center justify-center">
        <Icon name="chevron_right" />
      </span>
    </button>
  );
}
