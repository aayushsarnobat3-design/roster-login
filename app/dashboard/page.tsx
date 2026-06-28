import AppLayout from "../../components/layout/AppLayout";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import AiBrief from "../../components/dashboard/AiBrief";
import StatsCards from "../../components/dashboard/StatsCards";
import CampaignWorkspace from "../../components/dashboard/CampaignWorkspace";

export default function DashboardPage() {
  return (
    <AppLayout>
      <DashboardHeader />

      <AiBrief />

      <StatsCards />

      <CampaignWorkspace />
    </AppLayout>
  );
}