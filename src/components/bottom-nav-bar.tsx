"use client";

import { useState } from "react";
import { Icon } from "./icon";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "search", label: "Search", icon: "travel_explore" },
  { id: "alerts", label: "Alerts", icon: "notifications_active" },
  { id: "profile", label: "Profile", icon: "person" },
] as const;

export function BottomNavBar() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("dashboard");

  return (
    <nav className="fixed bottom-0 left-0 w-full rounded-t-xl z-50 bg-surface-container-low/80 backdrop-blur-2xl border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,210,255,0.1)] md:hidden">
      <div className="flex justify-around items-center w-full px-4 py-2 pb-safe">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 transition-transform duration-200 ${
                isActive
                  ? "bg-secondary-container/50 text-on-secondary-container scale-90"
                  : "text-on-surface-variant/80 hover:bg-primary-container/30"
              }`}
            >
              <Icon name={tab.icon} filled={isActive} />
              <span className="font-label-sm text-label-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
