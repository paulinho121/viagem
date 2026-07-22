import { Icon } from "./icon";
import type { MarketIndex } from "@/lib/types";

export function MarketIndexCard({ index }: { index: MarketIndex }) {
  return (
    <div className="glass-card rounded-xl p-6 price-gradient">
      <h3 className="font-label-sm text-on-surface-variant mb-4 uppercase">Índice de Volatilidade de Mercado</h3>
      <div className="flex items-end justify-between mb-2">
        <span className="text-4xl font-bold text-on-surface">{index.value.toFixed(1)}</span>
        <span className="text-tertiary flex items-center text-sm font-bold">
          <Icon name="trending_up" className="text-sm" /> +{index.changePct}%
        </span>
      </div>
      <div className="w-full h-16 mt-4">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
          <path
            className="animate-pulse"
            d={index.sparklinePath}
            fill="none"
            stroke="#00d2ff"
            strokeWidth="2"
          />
          <circle cx="100" cy="2" fill="#e9c400" r="3" />
        </svg>
      </div>
      <p className="text-xs text-on-surface-variant mt-2">
        Janela ideal de compra: <span className="text-on-surface font-bold">{index.optimalWindowLabel}</span>
      </p>
    </div>
  );
}
