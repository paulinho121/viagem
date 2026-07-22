import type { DataEngineStatus } from "@/lib/types";

export function ApiStatusCard({ status }: { status: DataEngineStatus }) {
  const percentConnected = Math.round((status.sourcesConnected / status.sourcesTotal) * 100);

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="relative w-3 h-3">
          {status.isLive && (
            <div className="absolute inset-0 bg-secondary rounded-full animate-ping opacity-75" />
          )}
          <div className="relative bg-secondary w-3 h-3 rounded-full" />
        </div>
        <span className="font-label-sm text-on-surface font-bold">Motor de Dados ao Vivo</span>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between text-xs">
          <span className="text-on-surface-variant">Fontes Conectadas</span>
          <span className="font-label-mono text-secondary">
            {status.sourcesConnected}/{status.sourcesTotal}
          </span>
        </div>
        <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
          <div className="bg-secondary h-full" style={{ width: `${percentConnected}%` }} />
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-on-surface-variant">Latência Global</span>
          <span className="font-label-mono text-tertiary">{status.latencyMs}ms</span>
        </div>
      </div>
    </div>
  );
}
