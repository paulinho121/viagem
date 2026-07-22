import { DashboardClient } from "@/components/dashboard-client";
import { ToastProvider } from "@/components/toast";
import { prisma } from "@/lib/db";
import { toFareAlert } from "@/lib/alerts";
import { currentUser, dataEngineStatus, marketIndex, opportunities } from "@/lib/mock-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const rows = await prisma.fareAlert.findMany({ orderBy: { createdAt: "desc" } });
  const initialAlerts = rows.map(toFareAlert);

  return (
    <ToastProvider>
      <DashboardClient
        user={currentUser}
        initialAlerts={initialAlerts}
        opportunities={opportunities}
        marketIndex={marketIndex}
        dataEngineStatus={dataEngineStatus}
      />
    </ToastProvider>
  );
}
