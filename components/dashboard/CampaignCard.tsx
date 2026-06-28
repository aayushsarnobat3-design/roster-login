"use client";

import { Campaign } from "../../types/Campaign";
import { Trash2 } from "lucide-react";
import { useCampaigns } from "../../context/CampaignContext";
import StatusBadge from "./StatusBadge";

interface CampaignCardProps {
  campaign: Campaign;
}

export default function CampaignCard({
  campaign,
}: CampaignCardProps) {
  const {
    deleteCampaign,
    setSelectedCampaign,
  } = useCampaigns();

  function handleEdit() {
    setSelectedCampaign(campaign);
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${campaign.campaign}"?`
    );

    if (!confirmed) return;

    deleteCampaign(campaign.id);
  }

  return (
    <div className="rounded-3xl bg-white border border-neutral-200 p-6 hover:shadow-lg transition">

      <div className="flex items-center justify-between">

        <div>
          <h3 className="text-xl font-semibold">
            {campaign.brand}
          </h3>

          <p className="text-neutral-500 text-sm">
            {campaign.creator}
          </p>
        </div>

        <StatusBadge status={campaign.status} />

      </div>

      <div className="mt-6">

        <p className="text-neutral-500">
          {campaign.campaign}
        </p>

        <p className="mt-2 font-medium">
          {campaign.deliverable}
        </p>

      </div>

      <div className="mt-6 flex items-center justify-between">

        <div>

          <p className="text-2xl font-bold">
            ₹{campaign.amount.toLocaleString("en-IN")}
          </p>

          <p className="text-sm text-neutral-500">
            {campaign.lastActivity}
          </p>

        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={handleEdit}
            className="rounded-xl border border-neutral-300 px-4 py-2 hover:bg-neutral-100 transition"
          >
            Edit
          </button>

          <button className="rounded-xl bg-neutral-900 px-5 py-2 text-white hover:opacity-90 transition">
            Open
          </button>

          <button
            onClick={handleDelete}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}