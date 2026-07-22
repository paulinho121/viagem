"use client";

import { useState } from "react";
import { TopAppBar } from "./top-app-bar";
import { BottomNavBar } from "./bottom-nav-bar";
import { AlertCard } from "./alert-card";
import { OpportunityCard } from "./opportunity-card";
import { MarketIndexCard } from "./market-index-card";
import { ApiStatusCard } from "./api-status-card";
import { Fab } from "./fab";
import { CreateAlertModal } from "./create-alert-modal";
import { Icon } from "./icon";
import { useToast } from "./toast";
import type { DataEngineStatus, FareAlert, MarketIndex, Opportunity, User } from "@/lib/types";

interface DashboardClientProps {
  user: User;
  initialAlerts: FareAlert[];
  opportunities: Opportunity[];
  marketIndex: MarketIndex;
  dataEngineStatus: DataEngineStatus;
}

export function DashboardClient({
  user,
  initialAlerts,
  opportunities,
  marketIndex,
  dataEngineStatus,
}: DashboardClientProps) {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [modalOpen, setModalOpen] = useState(false);
  const { showToast } = useToast();

  function handlePrimaryAction(alert: FareAlert) {
    showToast(
      alert.isPriceHit
        ? `Opening booking flow for ${alert.city} at ${alert.currency} ${alert.currentPrice}...`
        : `Quick booking started for ${alert.city}.`
    );
  }

  function handleSecondaryAction(alert: FareAlert) {
    showToast(alert.isPriceHit ? `Sharing ${alert.city} deal...` : `Alert settings for ${alert.city} opened.`);
  }

  function handleSelectOpportunity(opportunity: Opportunity) {
    showToast(`Viewing details for ${opportunity.title}.`);
  }

  async function handleCreateAlert(data: { origin: string; destination: string; targetPrice: number }) {
    const res = await fetch("/api/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      showToast("Failed to create alert. Please try again.");
      return;
    }

    const newAlert: FareAlert = await res.json();
    setAlerts((prev) => [newAlert, ...prev]);
    setModalOpen(false);
    showToast(`Alert created for ${data.origin} → ${data.destination}.`);
  }

  return (
    <>
      <TopAppBar user={user} />

      <main className="mt-24 mb-24 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full">
        <section className="mb-10">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-2">
            Good evening, {user.name}.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Ready for your next flight?{" "}
            <span className="text-secondary font-medium">
              {alerts.length} opportunities match your criteria today.
            </span>
          </p>
        </section>

        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="font-headline-md text-headline-md flex items-center gap-2">
                <Icon name="notifications_active" className="text-tertiary" filled />
                Active Alerts
              </h2>
              <p className="text-on-surface-variant font-label-sm">Real-time monitoring of your watched routes</p>
            </div>
            <button
              type="button"
              onClick={() => showToast("Showing all alerts.")}
              className="text-secondary font-label-sm flex items-center gap-1 hover:underline"
            >
              View All <Icon name="arrow_forward" className="text-sm" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter overflow-x-auto pb-4">
            {alerts.map((alert, i) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                className={i === 2 ? "hidden lg:block" : ""}
                onPrimaryAction={handlePrimaryAction}
                onSecondaryAction={handleSecondaryAction}
              />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2 className="font-headline-md text-headline-md">Price Opportunities</h2>
              <span className="bg-secondary-container/20 text-secondary-container px-4 py-1 rounded-full font-label-sm border border-secondary-container/30">
                High Conviction
              </span>
            </div>
            <div className="space-y-4">
              {opportunities.map((opp) => (
                <OpportunityCard key={opp.id} opportunity={opp} onSelect={handleSelectOpportunity} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter">
            <MarketIndexCard index={marketIndex} />
            <ApiStatusCard status={dataEngineStatus} />
          </div>
        </section>
      </main>

      <BottomNavBar />
      <Fab onCreateAlert={() => setModalOpen(true)} />

      {modalOpen && <CreateAlertModal onClose={() => setModalOpen(false)} onCreate={handleCreateAlert} />}
    </>
  );
}
