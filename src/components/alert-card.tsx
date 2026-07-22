import { Icon } from "./icon";
import { formatPrice } from "@/lib/format";
import type { FareAlert } from "@/lib/types";

const accentClasses: Record<FareAlert["accent"], { border: string; chipBg: string; chipText: string; price: string }> = {
  secondary: { border: "border-secondary", chipBg: "bg-secondary/10", chipText: "text-secondary", price: "text-tertiary" },
  tertiary: { border: "border-tertiary", chipBg: "bg-tertiary/10", chipText: "text-tertiary", price: "text-tertiary" },
  primary: { border: "border-primary/30", chipBg: "bg-primary/10", chipText: "text-primary", price: "text-on-surface" },
};

const trendIcon: Record<FareAlert["trend"], string> = {
  down: "trending_down",
  up: "trending_up",
  flat: "trending_flat",
};

interface AlertCardProps {
  alert: FareAlert;
  className?: string;
  onPrimaryAction: (alert: FareAlert) => void;
  onSecondaryAction: (alert: FareAlert) => void;
}

export function AlertCard({ alert, className, onPrimaryAction, onSecondaryAction }: AlertCardProps) {
  const accent = accentClasses[alert.accent];
  const isPrimaryTrack = alert.accent === "primary";

  return (
    <div
      className={`glass-card rounded-xl p-6 border-l-4 ${accent.border} relative overflow-hidden group ${className ?? ""}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <Icon name={alert.icon} className="text-6xl" />
      </div>
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col">
          <span className="font-label-mono text-label-mono text-on-surface-variant">
            {alert.origin} &rarr; {alert.destination}
          </span>
          <span className="font-headline-md text-headline-md">
            {alert.city}
            {alert.country ? `, ${alert.country}` : ""}
          </span>
        </div>
        <span
          className={`${accent.chipBg} ${accent.chipText} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}
        >
          {alert.cabinLabel}
        </span>
      </div>
      <div
        className={`flex justify-between items-center mt-6 p-3 bg-surface-container-lowest rounded-lg ${
          alert.isPriceHit ? "neon-glow" : ""
        }`}
      >
        <div>
          <p className="text-xs text-on-surface-variant uppercase">Atual</p>
          <p className={`font-label-mono text-lg ${alert.isPriceHit ? "text-tertiary" : "text-on-surface"}`}>
            {formatPrice(alert.currentPrice, alert.currency)}
          </p>
        </div>
        <div className={`flex items-center ${alert.isPriceHit ? "text-tertiary animate-pulse" : accent.chipText}`}>
          <Icon name={alert.isPriceHit ? "check_circle" : trendIcon[alert.trend]} />
        </div>
        <div className="text-right">
          <p className="text-xs text-on-surface-variant uppercase">Meta</p>
          <p className={`font-label-mono text-lg ${alert.isPriceHit ? "text-on-surface" : "text-tertiary"}`}>
            {formatPrice(alert.targetPrice, alert.currency)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {isPrimaryTrack ? (
          <button
            type="button"
            onClick={() => onPrimaryAction(alert)}
            className="flex-1 border border-secondary text-secondary py-2 rounded-lg font-label-sm hover:bg-secondary/10 transition-all"
          >
            Acompanhar
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onPrimaryAction(alert)}
              className={`flex-1 ${
                alert.isPriceHit ? "bg-tertiary text-on-tertiary" : "bg-secondary text-on-secondary-container"
              } py-2 rounded-lg font-label-sm hover:brightness-110 transition-all`}
            >
              {alert.isPriceHit ? "Reservar Agora" : "Reserva Rápida"}
            </button>
            <button
              type="button"
              aria-label={alert.isPriceHit ? "Compartilhar alerta" : "Configurações do alerta"}
              onClick={() => onSecondaryAction(alert)}
              className="px-3 border border-outline-variant rounded-lg hover:bg-white/5 transition-colors"
            >
              <Icon name={alert.isPriceHit ? "share" : "settings"} className="text-sm" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
