"use client";

import {
  FolderKanban,
  HandCoins,
  Receipt,
  CheckCircle2,
} from "lucide-react";

import StatCard from "./StatCard";
import { useCampaigns } from "../../context/CampaignContext";

export default function StatsCards() {
  const { campaigns } = useCampaigns();

  const activeCampaigns = campaigns.length;

  const negotiations = campaigns.filter(
    (campaign) => campaign.status === "Negotiation"
  ).length;

  const pendingInvoices = campaigns.filter(
    (campaign) => campaign.status === "Pending Invoice"
  ).length;

  const completed = campaigns.filter(
    (campaign) => campaign.status === "Completed"
  ).length;

  return (
    <div className="grid grid-cols-4 gap-6 mb-10">
      <StatCard
        title="Active Campaigns"
        value={activeCampaigns.toString()}
        subtitle="Currently running"
        icon={<FolderKanban size={22} />}
      />

      <StatCard
        title="Negotiations"
        value={negotiations.toString()}
        subtitle="Require attention"
        icon={<HandCoins size={22} />}
      />

      <StatCard
        title="Pending Invoices"
        value={pendingInvoices.toString()}
        subtitle="Awaiting approval"
        icon={<Receipt size={22} />}
      />

      <StatCard
        title="Completed"
        value={completed.toString()}
        subtitle="This month"
        icon={<CheckCircle2 size={22} />}
      />
    </div>
  );
}