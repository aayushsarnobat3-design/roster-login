"use client";

import CampaignCard from "./CampaignCard";
import { useCampaigns } from "../../context/CampaignContext";
import { useDashboard } from "../../context/DashboardContext";

export default function CampaignWorkspace() {
  const { campaigns } = useCampaigns();

  const { searchQuery } = useDashboard();

  console.log("Workspace:", searchQuery);

  const filteredCampaigns = campaigns.filter((campaign) => {
    const query = searchQuery.toLowerCase();

    return (
      campaign.brand.toLowerCase().includes(query) ||
      campaign.creator.toLowerCase().includes(query) ||
      campaign.campaign.toLowerCase().includes(query) ||
      campaign.deliverable.toLowerCase().includes(query)
    );
  });

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold">
            Active Campaigns
          </h2>

          <p className="text-neutral-500 mt-1">
            Track negotiations and campaign progress.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {filteredCampaigns.length > 0 ? (
          filteredCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 p-12 text-center text-neutral-500">
            No campaigns found.
          </div>
        )}
      </div>
    </section>
  );
}