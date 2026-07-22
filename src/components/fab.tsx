"use client";

import { Icon } from "./icon";

interface FabProps {
  onCreateAlert: () => void;
}

export function Fab({ onCreateAlert }: FabProps) {
  return (
    <div className="hidden md:flex fixed bottom-8 right-8 z-50 flex-col gap-4">
      <button
        type="button"
        onClick={onCreateAlert}
        aria-label="Criar novo alerta"
        className="bg-secondary text-on-secondary w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all neon-glow"
      >
        <Icon name="add" />
      </button>
      <button
        type="button"
        aria-label="Ajuda"
        className="bg-surface-container-highest text-on-surface w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all border border-outline-variant/30"
      >
        <Icon name="help_outline" />
      </button>
    </div>
  );
}
