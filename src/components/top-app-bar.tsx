"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";
import { useToast } from "./toast";
import { getExistingPushSubscription, isPushSupported, subscribeToPush } from "@/lib/push-client";
import type { User } from "@/lib/types";

export function TopAppBar({ user }: { user: User }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pushSubscribed, setPushSubscribed] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    getExistingPushSubscription().then((sub) => setPushSubscribed(!!sub));
  }, []);

  async function handleEnablePush() {
    if (pushSubscribed) return;
    if (!isPushSupported()) {
      showToast("Notificações push não são suportadas neste navegador.");
      return;
    }
    try {
      await subscribeToPush();
      setPushSubscribed(true);
      showToast("Notificações ativadas. Você será avisado quando um preço atingir sua meta.");
    } catch {
      showToast("Não foi possível ativar as notificações. Verifique as permissões do navegador.");
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container/70 backdrop-blur-xl border-b border-outline-variant/20 shadow-md">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <Icon name="flight_takeoff" className="text-primary text-3xl" />
          <span className="font-headline-md text-headline-md tracking-tighter text-secondary">
            AeroPulse
          </span>
        </div>

        {searchOpen && (
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => !query && setSearchOpen(false)}
            placeholder="Buscar rotas, cidades, companhias..."
            className="flex-1 max-w-md bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-4 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-secondary-container"
          />
        )}

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            aria-label={pushSubscribed ? "Notificações ativadas" : "Ativar notificações"}
            onClick={handleEnablePush}
            className={`transition-colors ${
              pushSubscribed ? "text-tertiary" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <Icon name="notifications_active" filled={pushSubscribed} />
          </button>
          <button
            type="button"
            aria-label="Buscar"
            onClick={() => setSearchOpen((v) => !v)}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <Icon name={searchOpen ? "close" : "search"} />
          </button>
          <div className="relative">
            <div
              className="w-10 h-10 rounded-full border-2 border-secondary-container bg-surface-container-high flex items-center justify-center font-label-sm text-secondary"
              title={user.name}
            >
              {user.avatarInitials}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-tertiary rounded-full border-2 border-surface shadow-sm" />
          </div>
        </div>
      </div>
    </header>
  );
}
